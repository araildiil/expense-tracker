import pool from '../db.js';

const selectExpenses = `
  SELECT
    e.id,
    e.title,
    e.amount,
    e.date,
    e.category_id AS "categoryId",
    c.name AS category,
    e.payment_method_id AS "paymentMethodId",
    p.name AS "paymentMethod"
  FROM expenses e
  JOIN categories c ON c.id = e.category_id
  JOIN payment_methods p ON p.id = e.payment_method_id
`;

export async function getExpensePage({ category, page, limit }) {
  const filter = 'WHERE ($1::text IS NULL OR LOWER(c.name) = LOWER($1))';
  const offset = (page - 1) * limit;

  const rows = await pool.query(
    `${selectExpenses} ${filter} ORDER BY e.id DESC LIMIT $2 OFFSET $3`,
    [category, limit, offset]
  );

  const count = await pool.query(
    `SELECT COUNT(*)::int AS total
     FROM expenses e
     JOIN categories c ON c.id = e.category_id
     ${filter}`,
    [category]
  );

  return { data: rows.rows, total: count.rows[0].total };
}

export async function findExpenseById(id) {
  const result = await pool.query(`${selectExpenses} WHERE e.id = $1`, [id]);
  return result.rows[0];
}

export async function addExpense({ title, amount, date, categoryId, paymentMethodId }) {
  const result = await pool.query(
    `INSERT INTO expenses (title, amount, date, category_id, payment_method_id)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [title.trim(), amount, date, categoryId, paymentMethodId]
  );

  return findExpenseById(result.rows[0].id);
}

export async function updateExpense(id, { title, amount, date, categoryId, paymentMethodId }) {
  const result = await pool.query(
    `UPDATE expenses
     SET title = $1, amount = $2, date = $3, category_id = $4, payment_method_id = $5
     WHERE id = $6
     RETURNING id`,
    [title.trim(), amount, date, categoryId, paymentMethodId, id]
  );

  if (result.rowCount === 0) return undefined;

  return findExpenseById(id);
}

export async function deleteExpense(id) {
  const result = await pool.query('DELETE FROM expenses WHERE id = $1', [id]);
  return result.rowCount > 0;
}