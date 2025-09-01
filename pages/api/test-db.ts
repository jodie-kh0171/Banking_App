import { db } from "@/lib/db";

export default async function handler(req, res) {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");
    res.status(200).json({ success: true, result: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}
