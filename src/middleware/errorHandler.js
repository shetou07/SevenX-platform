const { ValidationError } = require('mongoose').Error;

module.exports = function errorHandler(err, req, res, next) {
  const isProd = process.env.NODE_ENV === 'production';
  if (err instanceof ValidationError) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors: Object.values(err.errors).map(e => ({ field: e.path, message: e.message })) });
  }

  if (err.name === 'CastError') {
    return res.status(404).json({ success: false, message: 'Resource not found' });
  }

  if (err.code === 11000) {
    const key = Object.keys(err.keyValue)[0];
    return res.status(409).json({ success: false, message: `${key} already exists` });
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({ success: false, message: 'Authentication error' });
  }

  const status = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Internal server error';
  if (!isProd) {
    return res.status(status).json({ success: false, message, stack: err.stack });
  }
  return res.status(status).json({ success: false, message });
};
