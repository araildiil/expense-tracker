function isFilledString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isPositiveInteger(value) {
  return Number.isInteger(value) && value > 0;
}

export function validateExpense(req, res, next) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ message: 'Request body must be a JSON object' });
  }

  const { title, amount, date, categoryId, paymentMethodId } = req.body;

  if (!isFilledString(title)) {
    return res.status(400).json({ message: 'Title is required and must be a string' });
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ message: 'Amount is required and must be a number greater than 0' });
  }

  if (!isPositiveInteger(categoryId)) {
    return res.status(400).json({ message: 'categoryId is required and must be a positive integer' });
  }

  if (!isPositiveInteger(paymentMethodId)) {
    return res.status(400).json({ message: 'paymentMethodId is required and must be a positive integer' });
  }

  if (!isValidDate(date)) {
    return res.status(400).json({ message: 'Date is required and must be in YYYY-MM-DD format' });
  }

  next();
}