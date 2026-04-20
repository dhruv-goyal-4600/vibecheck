const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const optionalAuth = require('../middleware/optionalAuth');
const upload = require('../middleware/upload');
const {
  getProfile,
  getMyProfile,
  updateProfile,
  getSavedJournals,
  saveJournal,
  unsaveJournal,
} = require('../controllers/userController');

// GET  /api/users/me/profile      — Own profile (with drafts)
router.get('/me/profile', auth, getMyProfile);

// PUT  /api/users/me              — Update own profile
router.put('/me', auth, upload.single('avatar'), updateProfile);

// GET  /api/users/me/saved        — Get bookmarked journals
router.get('/me/saved', auth, getSavedJournals);

// POST /api/users/me/saved/:journalId  — Bookmark a journal
router.post('/me/saved/:journalId', auth, saveJournal);

// DELETE /api/users/me/saved/:journalId — Remove bookmark
router.delete('/me/saved/:journalId', auth, unsaveJournal);

// GET  /api/users/:id/profile     — Public profile
//      Must be AFTER /me routes to avoid "me" being parsed as :id
router.get('/:id/profile', optionalAuth, getProfile);

module.exports = router;
