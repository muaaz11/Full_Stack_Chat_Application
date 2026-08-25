import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

export const connectDB = async () => {
  try {
    const client = await pool.connect();
    console.log("postgrSQL connected");
    client.release();
  } catch (error: any) {
    console.log("Error connecting DB", error);
    error.exit(1);
  }
};
