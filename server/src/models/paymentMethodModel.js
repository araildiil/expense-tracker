import pool from '../db.js';

export async function getAllPaymentMethods() {
  const result = await pool.query('SELECT id, name FROM payment_methods ORDER BY id');
  return result.rows;
}
