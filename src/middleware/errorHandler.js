function errorHandler(err, req, res, next) {
  console.error(err);
  if (res.headersSent) return next(err);

  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid book ID format' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: 'A book with this ISBN already exists' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false, message: 'Database validation failed',
      errors: Object.values(err.errors).map(e => ({ field: e.path, message: e.message }))
    });
  }

  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: status === 500 ? 'Internal server error' : err.message
  });
}
module.exports = errorHandler;
