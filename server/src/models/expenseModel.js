const expenses = [
  { id: 1, title: 'Lunch', amount: 2500, category: 'Food', date: '2026-12-24' },
  { id: 2, title: 'Bus ticket', amount: 120, category: 'Transport', date: '2026-12-25' },
  { id: 3, title: 'Notebook', amount: 800, category: 'Education', date: '2026-12-26' },
  { id: 4, title: 'Groceries', amount: 5400, category: 'Food', date: '2026-12-27' },
];
let nextId = 5;

export function getAllExpenses() {
  return expenses.slice();
}

export function findExpenseById(id) {
  return expenses.find(expense => expense.id === id);
}

export function addExpense({ title, amount, category, date }) {
  const expense = { id: nextId++, title, amount, category, date };
  expenses.push(expense);
  return expense;
}

export function updateExpense(id, { title, amount, category, date }) {
  const expense = findExpenseById(id);
  if (!expense) return undefined;

  Object.assign(expense, { title, amount, category, date });
  return expense;
}

export function deleteExpense(id) {
  const index = expenses.findIndex(expense => expense.id === id);
  if (index === -1) return false;

  expenses.splice(index, 1);
  return true;
}
