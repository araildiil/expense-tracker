const MAX_ID = 2147483647;

export function validateId(req, res, next) {
  const id = Number(req.params.id);
  if (!/^\d+$/.test(req.params.id) || id < 1 || id > MAX_ID) {
    return res.status(400).json({ error: 'id must be a positive integer' });
  }
  next();
}

export function validateCategory(req, res, next) {
  const name = req.body?.name;
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 50) {
    return res.status(400).json({ error: 'name is required (1-50 characters)' });
  }
  req.body.name = name.trim();
  next();
}
