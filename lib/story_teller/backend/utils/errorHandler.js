const logger = require('./logger');

// Central error handler middleware
const errorHandler = (err, req, res, next) => {
  logger.error('Error:', err.message);
  logger.error(err.stack);

  // Handle specific error types
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: 'validation_error', details: err.message });
  }

  if (err.name === 'AuthenticationError') {
    return res.status(401).json({ error: 'authentication_error', details: err.message });
  }

  // Default to 500 internal server error
  return res.status(500).json({
    error: 'internal_server_error',
    message: process.env.NODE_ENV === 'production'
      ? 'An unexpected error occurred'
      : err.message
  });
};

module.exports = errorHandler;