const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { signup, login, googleLogin, getMe } = require('../controllers/authController');

// POST /api/auth/signup  — Create new account (email/password)
router.post('/signup', signup);

// POST /api/auth/login   — Login with email/password
router.post('/login', login);

// POST /api/auth/google  — Login/signup with Google OAuth
router.post('/google', googleLogin);

// GET  /api/auth/me      — Get current user (requires auth)
router.get('/me', auth, getMe);

module.exports = router;
