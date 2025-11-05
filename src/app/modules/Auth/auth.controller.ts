import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import { StatusCodes } from "http-status-codes";

export class AuthController {
  static async loginUser(req: Request, res: Response) {
    // console.log(req.body)
    const result = await AuthService.loginUser(req.body);

    // set refresh token as httpOnly cookie
    const { refreshToken } = result;
    res.cookie("refreshToken", refreshToken, {
      secure: false, // set true in prod (https)
      httpOnly: true, //set true in prod
    });

    // res.send(result);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "✅ User logged in successfully",
      data: {
        accessToken: result.accessToken,
        needPasswordChange: result.needPasswordChange,
      },
    });
  }

  //refresh token app creation

  static async refreshToken(req: Request, res: Response) {
    const { refreshToken } = req.cookies || {};
    const result = await AuthService.refreshToken(refreshToken);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Generate Access Token successfully",
      data: result,
    });
  }
}
