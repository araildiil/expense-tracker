import pool from '../db.js';

export async function findAll() {
  const { rows } = await pool.query('SELECT id, name FROM categories ORDER BY id');
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query('SELECT id, name FROM categories WHERE id = $1', [id]);
  return rows[0];
}

export async function create(name) {
  const { rows } = await pool.query(
    'INSERT INTO categories (name) VALUES ($1) RETURNING id, name',
    [name]
  );
  return rows[0];
}

export async function update(id, name) {
  const { rows } = await pool.query(
    'UPDATE categories SET name = $1 WHERE id = $2 RETURNING id, name',
    [name, id]
  );
  return rows[0];
}

export async function remove(id) {
  const { rowCount } = await pool.query('DELETE FROM categories WHERE id = $1', [id]);
  return rowCount > 0;
}

export async function findExpenses(categoryId) {
  const { rows } = await pool.query(
    `SELECT e.id, e.title, e.amount, e.date,
            c.name AS category, p.name AS payment_method
     FROM expenses e
     JOIN categories c ON c.id = e.category_id
     JOIN payment_methods p ON p.id = e.payment_method_id
     WHERE c.id = $1
     ORDER BY e.date DESC, e.id DESC`,
    [categoryId]
  );
  return rows;
}
