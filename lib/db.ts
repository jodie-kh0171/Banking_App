import mysql, { Pool } from "mysql2/promise";

let pool: Pool;

if (!pool) {
  pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,
  });
}

export const db = pool;

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  date_of_birth: string; 
  ssn: string;
  email: string;
  password: string;
  created_at: string;
}
