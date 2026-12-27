export function notFound(req, res) {
  res.status(404).json({ message: `Route ${req.method} ${req.path} not found` });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body contains invalid JSON' });
  }

  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: 'Bad request' });
  }

  console.error(err);
  return res.status(500).json({ message: 'Internal server error' });
}
