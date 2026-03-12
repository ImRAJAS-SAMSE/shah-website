/**
 * Global Express error handler.
 * Catches all errors thrown in controllers or middleware.
 */
const errorHandler = (err, _req, res, _next) => {
  console.error("ERROR:", err.message);

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: "Validation failed", details: messages });
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(409).json({ error: `Duplicate value for field: ${field}` });
  }

  // Mongoose bad ObjectId
  if (err.name === "CastError" && err.kind === "ObjectId") {
    return res.status(400).json({ error: "Invalid ID format" });
  }

  // Joi validation (if thrown manually)
  if (err.isJoi) {
    const messages = err.details.map((d) => d.message);
    return res.status(400).json({ error: "Validation failed", details: messages });
  }

  // Default
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
  });
};

module.exports = errorHandler;
