import {
  getExpensePage,
  findExpenseById,
  addExpense,
  updateExpense,
  deleteExpense,
} from '../models/expenseModel.js';

const DEFAULT_LIMIT = 5;
const MAX_LIMIT = 100;
const MAX_PAGE = 1000000;

function readNumber(value, fallback, max) {
  if (value === undefined) return fallback;
  if (typeof value !== 'string' || !/^\d+$/.test(value)) return null;

  const number = Number(value);
  return number >= 1 && number <= max ? number : null;
}

export async function getExpenses(req, res) {
  const { category } = req.query;
  if (category !== undefined && typeof category !== 'string') {
    return res.status(400).json({ message: 'Provide only one category' });
  }

  const page = readNumber(req.query.page, 1, MAX_PAGE);
  const limit = readNumber(req.query.limit, DEFAULT_LIMIT, MAX_LIMIT);
  if (page === null || limit === null) {
    return res.status(400).json({
      message: `Page must be a positive integer and limit must be from 1 to ${MAX_LIMIT}`,
    });
  }

  const { data, total } = await getExpensePage({
    category: category?.trim() || null,
    page,
    limit,
  });

  return res.json({ data, page, limit, total });
}

export async function getExpenseById(req, res) {
  const expense = await findExpenseById(req.expenseId);
  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  return res.json(expense);
}

export async function createExpense(req, res) {
  const expense = await addExpense(req.body);
  return res.status(201).location(`/api/expenses/${expense.id}`).json(expense);
}

export async function editExpense(req, res) {
  const expense = await updateExpense(req.expenseId, req.body);
  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  return res.json(expense);
}

export async function removeExpense(req, res) {
  const deleted = await deleteExpense(req.expenseId);
  if (!deleted) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  return res.status(204).end();
}