const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const optionalAuth = require('../middleware/optionalAuth');
const upload = require('../middleware/upload');
const {
  getPublicJournals,
  getMyJournals,
  getJournalById,
  createJournal,
  updateJournal,
  publishJournal,
  deleteJournal,
} = require('../controllers/journalController');

// Upload fields: coverImage (single) + photos (up to 10)
const journalUpload = upload.fields([
  { name: 'coverImage', maxCount: 1 },
  { name: 'photos', maxCount: 10 },
]);

// GET  /api/journals       — Discovery feed (public, published)
router.get('/', optionalAuth, getPublicJournals);

// GET  /api/journals/me    — My journals (drafts + published)
//      Must be BEFORE /:id to avoid "me" being parsed as an ID
router.get('/me', auth, getMyJournals);

// GET  /api/journals/:id   — Single journal detail
router.get('/:id', optionalAuth, getJournalById);

// POST /api/journals       — Create journal (draft or published)
router.post('/', auth, journalUpload, createJournal);

// PUT  /api/journals/:id   — Update own journal (edit / auto-save)
router.put('/:id', auth, journalUpload, updateJournal);

// PUT  /api/journals/:id/publish — Publish a draft
router.put('/:id/publish', auth, publishJournal);

// DELETE /api/journals/:id — Delete own journal
router.delete('/:id', auth, deleteJournal);

module.exports = router;
