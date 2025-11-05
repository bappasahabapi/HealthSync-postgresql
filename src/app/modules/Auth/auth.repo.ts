import { pool } from "../../../database/pool";
import { UserStatus } from "../../../shared/enums";

export type TDbUser = {
  email: string;
  password: string;
  role: string;
//   status: string; // 'ACTIVE' | 'INACTIVE'
  status: UserStatus
  need_password_change: boolean;
};

export const AuthRepo = {
  async findByEmail(email: string): Promise<TDbUser | null> {
    const { rows } = await pool.query<TDbUser>(
      `SELECT email, password, role, status, need_password_change
       FROM users
       WHERE email = $1
       LIMIT 1;`, 
      [email]
    );
    return rows[0] || null;
  },

  async isActive(email: string): Promise<boolean> {
    const { rows } = await pool.query<{ status: string }>(
      `SELECT status FROM users WHERE email = $1 LIMIT 1;`,
      [email]
    );
    if (!rows[0]) return false;
    return rows[0].status === UserStatus.ACTIVE;
  },
};
