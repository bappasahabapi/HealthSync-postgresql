import { pool } from "../../../database/pool";
import { UserStatus } from "../../../shared/enums";

export type AdminRecord = {
  id: string;
  name: string;
  email: string;
  profilePhoto?: string | null;
  contactNumber: string;
  isDeleted: boolean;
  created_at: Date;
  updated_at: Date;
};

//pagination filtering searching
export const AdminRepo = {
  async search(params: any, options: any) {
    const { searchTerm, ...filterData } = params || {};
    const limit = Math.max(1, Number(options?.limit || 10));
    const page = Math.max(1, Number(options?.page || 1));
    const skip = Number(options?.skip ?? (page - 1) * limit);
    const sortBy = options?.sortBy || "created_at";
    const sortOrder =
      (options?.sortOrder || "desc").toLowerCase() === "asc" ? "ASC" : "DESC";

    const where: string[] = ["is_deleted = false"];
    const values: any[] = [];
    let idx = 1;

    if (searchTerm) {
      where.push(
        "(name ILIKE $" +
          idx +
          " OR email ILIKE $" +
          idx +
          " OR contactNumber ILIKE $" +
          idx +
          ")"
      );
      values.push(`%${searchTerm}%`);
      idx += 1;
    }

    for (const [k, v] of Object.entries(filterData)) {
      where.push(`${k} = $${idx}`);
      values.push(v);
      idx += 1;
    }

    const whereSql = where.length ? "WHERE " + where.join(" AND ") : "";
    const sql = `SELECT * FROM admins ${whereSql} ORDER BY ${sortBy} ${sortOrder} OFFSET ${skip} LIMIT ${limit}`;
    const countSql = `SELECT COUNT(*)::int AS count FROM admins ${whereSql}`;
    const [rowsRes, countRes] = await Promise.all([
      pool.query(sql, values),
      pool.query(countSql, values),
    ]);

    return {
      meta: {
        page,
        limit,
        total: countRes.rows[0].count as number,
      },
      data: rowsRes.rows as AdminRecord[],
    };
  },

  async getById(id: string): Promise<AdminRecord | null> {
    const { rows } = await pool.query(
      `SELECT * FROM admins WHERE id = $1 AND is_deleted = false`,
      [id]
    );
    return rows[0] || null;
  },

  async create(
    client: any,
    data: {
      name: string;
      email: string;
      profilePhoto?: string | null;
      contactNumber: string;
    }
  ): Promise<AdminRecord> {
    const { rows } = await client.query(
      `INSERT INTO admins (id, name, email, profilePhoto, contactNumber, is_deleted)
       VALUES (uuid_generate_v4(), $1, $2, $3, $4, false)
       RETURNING *`,
      [data.name, data.email, data.profilePhoto ?? null, data.contactNumber]
    );
    return rows[0];
  },

  async update(id: string, data: Partial<AdminRecord>): Promise<AdminRecord> {
    // Simple dynamic SET builder (only for a few allowed fields)
    const allowed = [
      "name",
      "email",
      "profilePhoto",
      "contactNumber",
      "isDeleted",
    ];
    const sets: string[] = [];
    const values: any[] = [];
    let idx = 1;
    for (const k of allowed) {
      if (Object.prototype.hasOwnProperty.call(data, k)) {
        const column = k === "isDeleted" ? "is_deleted" : k;
        sets.push(`${column} = $${idx}`);
        values.push((data as any)[k]);
        idx += 1;
      }
    }
    sets.push(`updated_at = NOW()`);
    const sql = `UPDATE admins SET ${sets.join(
      ", "
    )} WHERE id = $${idx} RETURNING *`;
    values.push(id);
    const { rows } = await pool.query(sql, values);
    return rows[0];
  },

  async hardDelete(client: any, id: string) {
    // fetch admin by id to get email
    const { rows } = await client.query(`SELECT * FROM admins WHERE id = $1`, [
      id,
    ]);
    if (!rows[0]) throw new Error("Admin not found");
    const email = rows[0].email as string;
    await client.query(`DELETE FROM admins WHERE id = $1`, [id]);
    await client.query(`DELETE FROM users WHERE email = $1`, [email]);
  },

  async softDelete(client: any, id: string) {
    const { rows } = await client.query(
      `UPDATE admins SET is_deleted = true, updated_at = NOW() WHERE id = $1 RETURNING email`,
      [id]
    );
    if (!rows[0]) throw new Error("Admin not found");
    const email = rows[0].email as string;
    await client.query(
      `UPDATE users SET status = $1, updated_at = NOW() WHERE email = $2`,
      [UserStatus.DELETED, email]
    );
  },
};
