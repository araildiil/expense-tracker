import {
  getAllExpenses,
  findExpenseById,
  addExpense,
  updateExpense,
  deleteExpense,
} from '../models/expenseModel.js';

export function getExpenses(req, res) {
  const { category } = req.query;
  if (category !== undefined && typeof category !== 'string') {
    return res.status(400).json({ message: 'Provide only one category' });
  }

  const expenses = getAllExpenses();
  const filter = category?.trim().toLowerCase();
  if (!filter) return res.json(expenses);

  return res.json(expenses.filter(expense => expense.category.toLowerCase() === filter));
}

export function getExpenseById(req, res) {
  const expense = findExpenseById(req.expenseId);
  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  return res.json(expense);
}

export function createExpense(req, res) {
  const expense = addExpense(req.body);
  return res.status(201).json(expense);
}

export function editExpense(req, res) {
  const expense = updateExpense(req.expenseId, req.body);
  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  return res.json(expense);
}

export function removeExpense(req, res) {
  const deleted = deleteExpense(req.expenseId);
  if (!deleted) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  return res.status(204).end();
}
