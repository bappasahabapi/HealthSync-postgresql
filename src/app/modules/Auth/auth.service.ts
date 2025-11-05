import { pool } from "../../../database/pool";
import { UserStatus } from "../../../shared/enums";
import bcrypt from "bcryptjs";
import { AuthRepo } from "./auth.repo";
import { jwtHelpers } from "../../../helper/jwtHelpers";
import config from "../../../config";
import { Secret } from "jsonwebtoken";

type TLoginData = {
  email: string;
  password: string;
};

export const AuthService = {
  async loginUser(data: TLoginData) {
    // 1. Get user by email
    const userData = await AuthRepo.findByEmail(data.email);
    // return user

    if (!userData) {
      throw new Error("User not found");
    }

    // 2.Only ACTIVE users can login
    if (userData.status !== UserStatus.ACTIVE) {
      throw new Error("User is not active");
    }

    // 3.Check password
    const isCorrectPassword: boolean = await bcrypt.compare(
      data.password,
      userData.password
    );
    if (!isCorrectPassword) {
      throw new Error("Password is not correct");
    }

    //4.next make jwt token: what types of things i want to store
    const accessToken = jwtHelpers.generateToken(
      { email: userData.email, role: userData.role },
      config.jwt.jwt_secret as Secret,
      config.jwt.jwt_expire_in as string
    );

    const refreshToken = jwtHelpers.generateToken(
      { email: userData.email, role: userData.role },
      config.jwt.refresh_token as Secret,
      config.jwt.refresh_token_expire_in as string
    );

    return {
      accessToken,
      refreshToken,
      needPasswordChange: userData.need_password_change,
    };
  },

  //refresh token api
  async refreshToken(token: string) {
    // 1) Verify refresh token
    let decoded: any;
    try {
      // keep your helper name ("varifyToken") to match your existing helper
      decoded = jwtHelpers.varifyToken(
        token,
        config.jwt.refresh_token as Secret
      );
    } catch {
      throw new Error("You are not authorized! login first");
    }

    // 2) Ensure user still exists & active
    const user = await AuthRepo.findByEmail(decoded?.email);
    if (!user) {
      throw new Error("User not found");
    }
    if (user.status !== UserStatus.ACTIVE) {
      throw new Error("User is not active");
    }

    // 3) New access token
    const accessToken = jwtHelpers.generateToken(
      { email: user.email, role: user.role },
      config.jwt.jwt_secret as Secret,
      config.jwt.jwt_expire_in as string
    );

    return {
      accessToken,
      needPasswordChange: user.need_password_change,
    };
  },
};
