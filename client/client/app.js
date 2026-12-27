const API = '/api/expenses';
const form = document.querySelector('#form');
const filter = document.querySelector('#filter');
const list = document.querySelector('#list');
const total = document.querySelector('#total');
const message = document.querySelector('#message');
const save = document.querySelector('#save');
const cancel = document.querySelector('#cancel');
let editingId = null;

function showError(text) {
  message.textContent = text;
  message.hidden = !text;
}

async function request(url, options) {
  const res = await fetch(url, options);
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error || data?.message || `Ошибка ${res.status}`);
  }
  return data;
}

async function load() {
  const category = filter.elements.category.value.trim();
  const query = category ? `?category=${encodeURIComponent(category)}` : '';
  const expenses = await request(API + query);
  list.replaceChildren(...expenses.map(renderItem));
  if (!expenses.length) list.textContent = 'Расходов нет.';
  const sum = expenses.reduce((acc, e) => acc + e.amount, 0);
  total.textContent = `Итого: ${sum.toLocaleString('ru-RU')} ₸`;
}

function button(text, onClick) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'quiet';
  el.textContent = text;
  el.addEventListener('click', () => run(onClick));
  return el;
}

function renderItem(expense) {
  const li = document.createElement('li');
  const info = document.createElement('span');
  info.textContent = `${expense.title}: ${expense.amount} ₸, ${expense.category}, ${expense.date}`;
  li.append(
    info,
    button('Изменить', () => startEdit(expense.id)),
    button('Удалить', async () => {
      await request(`${API}/${expense.id}`, { method: 'DELETE' });
      if (editingId === expense.id) resetForm();
      await load();
    })
  );
  return li;
}

async function startEdit(id) {
  const expense = await request(`${API}/${id}`);
  for (const key of ['title', 'amount', 'category', 'date']) {
    form.elements[key].value = expense[key];
  }
  editingId = id;
  save.textContent = 'Сохранить';
  cancel.hidden = false;
}

function resetForm() {
  form.reset();
  editingId = null;
  save.textContent = 'Добавить';
  cancel.hidden = true;
}

async function run(action) {
  showError('');
  try {
    await action();
  } catch (err) {
    showError(err.message);
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  run(async () => {
    const body = Object.fromEntries(new FormData(form));
    // An empty amount stays a string so the server can reject it
    if (body.amount !== '') body.amount = Number(body.amount);
    await request(editingId === null ? API : `${API}/${editingId}`, {
      method: editingId === null ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    resetForm();
    await load();
  });
});

cancel.addEventListener('click', resetForm);
filter.addEventListener('submit', (event) => {
  event.preventDefault();
  run(load);
});
filter.addEventListener('reset', () => setTimeout(() => run(load)));

run(load);
