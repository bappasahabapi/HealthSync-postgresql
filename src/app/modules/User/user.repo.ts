import { pool } from "../../../database/pool";
import { UserRole, UserStatus } from "../../../shared/enums";

export type UserRecord = {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  needPasswordChange: boolean;
  status: UserStatus;
  created_at: Date;
  updated_at: Date;
};

export const UserRepo = {
  async create(
    client: any,
    data: { email: string; password: string; role: UserRole }
  ): Promise<void> {
    await client.query(
      `INSERT INTO users (id, email, password, role, need_password_change, status)
       VALUES (uuid_generate_v4(), $1, $2, $3, false, 'ACTIVE')`,
      [data.email, data.password, data.role]
    );
  },
  async deleteByEmail(client: any, email: string): Promise<void> {
    await client.query(`DELETE FROM users WHERE email = $1`, [email]);
  },
  async updateStatusByEmail(
    client: any,
    email: string,
    status: UserStatus
  ): Promise<void> {
    await client.query(
      `UPDATE users SET status = $1, updated_at = NOW() WHERE email = $2`,
      [status, email]
    );
  },
  async findByEmail(email: string): Promise<UserRecord | null> {
    const { rows } = await pool.query(
      `SELECT * FROM users WHERE email = $1 LIMIT 1`,
      [email]
    );
    return rows[0] || null;
  },
};
