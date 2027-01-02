const API = '/api/expenses';

const byId = (id) => document.getElementById(id);
const form = byId('expense-form');
const list = byId('list');
const message = byId('message');

const LIMIT = 5;

let editingId = null;
let currentPage = 1;

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? 'error' : '';
  message.hidden = false;
}

async function request(url, options = {}) {
  const response = await fetch(url, options);

  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`${response.status}: ${data.message}`);
  }

  return data;
}

async function run(action) {
  try {
    await action();
  } catch (error) {
    showMessage(error.message, true);
  }
}

function createButton(text, className, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.className = className;
  button.addEventListener('click', onClick);
  return button;
}

function render(expenses) {
  list.replaceChildren();

  for (const expense of expenses) {
    const row = document.createElement('tr');
    const { id, title, amount, category, paymentMethod, date } = expense;

    for (const value of [id, title, amount, category, paymentMethod, date]) {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    }

    const actions = document.createElement('td');
    actions.append(
      createButton('Edit', 'secondary', () => startEdit(expense)),
      createButton('Delete', 'danger', () => run(() => removeExpense(id)))
    );
    row.append(actions);
    list.append(row);
  }

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  byId('total').textContent = Number(total.toFixed(2));
  byId('empty').hidden = expenses.length > 0;
}

function renderPages(page, total) {
  const pageCount = Math.max(1, Math.ceil(total / LIMIT));

  byId('page-info').textContent = `Page ${page} of ${pageCount}`;
  byId('prev').disabled = page <= 1;
  byId('next').disabled = page >= pageCount;
  byId('pages').hidden = false;
}

async function loadExpenses() {
  const params = new URLSearchParams({ page: currentPage, limit: LIMIT });
  const category = byId('filter').value;
  if (category) params.set('category', category);

  const { data, page, total } = await request(`${API}?${params}`);

  if (data.length === 0 && page > 1) {
    currentPage = page - 1;
    await loadExpenses();
    return;
  }

  render(data);
  renderPages(page, total);
}

function fillSelect(select, placeholder, items, getValue) {
  select.replaceChildren(new Option(placeholder, ''));

  for (const item of items) {
    select.append(new Option(item.name, getValue(item)));
  }
}

async function loadOptions() {
  const [categories, paymentMethods] = await Promise.all([
    request('/api/categories'),
    request('/api/payment-methods'),
  ]);

  fillSelect(byId('category'), 'Choose category', categories, (item) => item.id);
  fillSelect(byId('filter'), 'All categories', categories, (item) => item.name);
  fillSelect(byId('payment-method'), 'Choose payment method', paymentMethods, (item) => item.id);
}

function startEdit(expense) {
  editingId = expense.id;
  byId('title').value = expense.title;
  byId('amount').value = expense.amount;
  byId('category').value = expense.categoryId;
  byId('payment-method').value = expense.paymentMethodId;
  byId('date').value = expense.date;
  byId('form-title').textContent = `Edit expense ${expense.id}`;
  byId('save').textContent = 'Save';
  byId('cancel').hidden = false;
  byId('title').focus();
}

function resetForm() {
  editingId = null;
  form.reset();
  byId('form-title').textContent = 'New expense';
  byId('save').textContent = 'Add';
  byId('cancel').hidden = true;
}

async function saveExpense() {
  const isEditing = editingId !== null;
  const expense = {
    title: byId('title').value.trim(),
    amount: Number(byId('amount').value),
    categoryId: Number(byId('category').value),
    paymentMethodId: Number(byId('payment-method').value),
    date: byId('date').value,
  };

  await request(isEditing ? `${API}/${editingId}` : API, {
    method: isEditing ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense),
  });

  resetForm();
  if (!isEditing) currentPage = 1;
  await loadExpenses();
  showMessage(isEditing ? 'Expense updated' : 'Expense added');
}

async function removeExpense(id) {
  await request(`${API}/${id}`, { method: 'DELETE' });

  if (editingId === id) {
    resetForm();
  }

  await loadExpenses();
  showMessage('Expense deleted');
}

async function findExpense() {
  const id = byId('find-id').value.trim();

  if (!id) {
    showMessage('Enter an id', true);
    return;
  }

  const expense = await request(`${API}/${encodeURIComponent(id)}`);
  render([expense]);
  byId('pages').hidden = true;
  showMessage(`Expense ${expense.id} found`);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  run(saveExpense);
});

byId('filter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  message.hidden = true;
  currentPage = 1;
  run(loadExpenses);
});

byId('find-form').addEventListener('submit', (event) => {
  event.preventDefault();
  run(findExpense);
});

byId('reset').addEventListener('click', () => {
  byId('filter').value = '';
  byId('find-id').value = '';
  message.hidden = true;
  currentPage = 1;
  run(loadExpenses);
});

byId('prev').addEventListener('click', () => {
  currentPage -= 1;
  run(loadExpenses);
});

byId('next').addEventListener('click', () => {
  currentPage += 1;
  run(loadExpenses);
});

byId('cancel').addEventListener('click', resetForm);

run(loadOptions);
run(loadExpenses);