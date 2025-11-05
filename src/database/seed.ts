import { Pool } from "pg";
// import * as bcrypt from "bcrypt";
import bcrypt from "bcryptjs";
import 'dotenv/config';

const DB_NAME = process.env.DB_NAME || "pghealthsync";

async function ensureDatabase() {
  const rootPool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: "postgres",
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
  });

  try {
    const found = await rootPool.query("SELECT 1 FROM pg_database WHERE datname = $1", [DB_NAME]);
    if (found.rowCount === 0) {
      await rootPool.query(`CREATE DATABASE ${DB_NAME}`);
      console.log(`✅ Database ${DB_NAME} created`);
    } else {
      console.log(`⚙️ Database ${DB_NAME} already exists`);
    }
  } finally {
    await rootPool.end();
  }
}

async function runInitSchema(client: any) {
  await client.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`);
  await client.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(50) NOT NULL,
      need_password_change BOOLEAN DEFAULT FALSE,
      status VARCHAR(50) DEFAULT 'ACTIVE',
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);
  await client.query(`
    CREATE TABLE IF NOT EXISTS admins (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      profilePhoto TEXT,
      contactNumber VARCHAR(20),
      is_deleted BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);
}

async function seedDefaults(client: any) {
  // Ensure default admin user + admin row
  const email = "admin@healthsync.com";
  const pass = "admin123";

  // users table
  const existing = await client.query("SELECT id FROM users WHERE email = $1", [email]);
  let userId: string | null = existing.rows[0]?.id ?? null;
  if (!userId) {
    // const hashed = await bcrypt.hash(pass, 12);
    const hashed = bcrypt.hashSync(pass, 12);
    const ins = await client.query(
      `INSERT INTO users (email, password, role)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [email, hashed, "ADMIN"]
    );
    userId = ins.rows[0].id;
    console.log("✅ Seeded default admin user");
  } else {
    console.log("ℹ️ Default admin user already exists");
  }

  // admins table
  const existingAdmin = await client.query("SELECT id FROM admins WHERE email = $1", [email]);
  if (existingAdmin.rowCount === 0) {
    await client.query(
      `INSERT INTO admins (name, email, profilePhoto, contactNumber, is_deleted)
       VALUES ($1, $2, $3, $4, false)`,
      ["Super Admin", email, null, "0000000000"]
    );
    console.log("✅ Seeded default admin profile");
  } else {
    console.log("ℹ️ Default admin profile already exists");
  }
}

async function main() {
  await ensureDatabase();

  const appPool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
  });

  const client = await appPool.connect();
  try {
    console.log("🌱 Starting seed...");
    await runInitSchema(client);
    await seedDefaults(client);
    console.log("🌱 Seeding complete!");
  } catch (e: any) {
    console.error("❌ Seeding error:", e?.message || e);
  } finally {
    client.release();
    await appPool.end();
    process.exit(0);
  }
}

main();
