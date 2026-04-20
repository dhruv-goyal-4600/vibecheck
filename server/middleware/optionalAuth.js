const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Optional auth middleware.
 * If a valid JWT is present, decodes and sets req.user.
 * If no JWT or invalid JWT, sets req.user = null and continues (does NOT fail).
 * Used on public routes that optionally enrich data for logged-in users (e.g. isSaved).
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      req.user = null;
      return next();
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password');
    req.user = user || null;
  } catch (error) {
    // Token invalid or expired — just continue without user
    req.user = null;
  }

  next();
};

module.exports = optionalAuth;
