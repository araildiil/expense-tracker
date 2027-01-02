const databaseErrors = {
  22001: { status: 400, message: "Value is too long" },
  22003: { status: 400, message: "Number is out of range" },
  23001: { status: 400, message: "Record is used by other records" },
  23503: {
    status: 400,
    message: "Related record does not exist or is still in use",
  },
  23514: { status: 400, message: "Value is not allowed" },
  23505: { status: 409, message: "Record with this value already exists" },
};

export function notFound(req, res) {
  res
    .status(404)
    .json({ message: `Route ${req.method} ${req.path} not found` });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === "entity.parse.failed") {
    return res
      .status(400)
      .json({ message: "Request body contains invalid JSON" });
  }

  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: "Bad request" });
  }

  const databaseError = databaseErrors[err.code];

  if (databaseError) {
    return res
      .status(databaseError.status)
      .json({ message: databaseError.message });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
}
