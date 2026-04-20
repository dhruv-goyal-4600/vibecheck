const Journal = require('../models/Journal');
const cloudinary = require('../config/cloudinary');


/**
 * GET /api/journals
 * Discovery Feed — public, published, shared-with-community journals.
 * Optional auth: if logged in, includes isSaved per card.
 * Query: ?category=&search=&page=&limit=
 */
exports.getPublicJournals = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 20 } = req.query;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    // Build filter
    const filter = { status: 'published', shareWithCommunity: true };

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (search) {
      filter.$text = { $search: search };
    }

    // Count total
    const total = await Journal.countDocuments(filter);

    // Fetch journals — only fields needed for cards (no budgetBreakdown, no photos)
    const journals = await Journal.find(filter)
      .select('title location category coverImage summary totalBudget rotate publishedAt author')
      .populate('author', 'name avatar')
      .sort({ publishedAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)
      .lean({ virtuals: true });

    // Compute isSaved for logged-in user (O(1) Set lookup)
    const savedSet = new Set(
      (req.user?.savedJournals || []).map(id => id.toString())
    );

    const response = journals.map(j => ({
      ...j,
      budgetFormatted: `₹${(j.totalBudget || 0).toLocaleString('en-IN')}`,
      isSaved: savedSet.has(j._id.toString()),
    }));

    res.json({
      journals: response,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
    });
  } catch (error) {
    console.error('getPublicJournals error:', error);
    res.status(500).json({ message: 'Server error fetching journals.' });
  }
};


/**
 * GET /api/journals/me
 * My journals — filter by ?status=draft|published or get all.
 * Requires auth.
 */
exports.getMyJournals = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = { author: req.user._id };

    if (status && ['draft', 'published'].includes(status)) {
      filter.status = status;
    }

    const journals = await Journal.find(filter)
      .select('title location category coverImage summary totalBudget status publishedAt updatedAt')
      .sort({ updatedAt: -1 })
      .lean({ virtuals: true });

    const response = journals.map(j => ({
      ...j,
      budgetFormatted: `₹${(j.totalBudget || 0).toLocaleString('en-IN')}`,
    }));

    res.json({ journals: response });
  } catch (error) {
    console.error('getMyJournals error:', error);
    res.status(500).json({ message: 'Server error fetching your journals.' });
  }
};


/**
 * GET /api/journals/:id
 * Single journal detail — full data.
 * Optional auth: includes isSaved if logged in.
 */
exports.getJournalById = async (req, res) => {
  try {
    const journal = await Journal.findById(req.params.id)
      .populate('author', 'name avatar')
      .lean({ virtuals: true });

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found.' });
    }

    // Check access: drafts only visible to author
    if (journal.status === 'draft') {
      if (!req.user || req.user._id.toString() !== journal.author._id.toString()) {
        return res.status(404).json({ message: 'Journal not found.' });
      }
    }

    // Compute isSaved
    const savedSet = new Set(
      (req.user?.savedJournals || []).map(id => id.toString())
    );

    res.json({
      ...journal,
      budgetFormatted: `₹${(journal.totalBudget || 0).toLocaleString('en-IN')}`,
      isSaved: savedSet.has(journal._id.toString()),
    });
  } catch (error) {
    console.error('getJournalById error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Journal not found.' });
    }
    res.status(500).json({ message: 'Server error.' });
  }
};


/**
 * POST /api/journals
 * Create a new journal (draft or published).
 * Requires auth. Accepts multipart FormData.
 */
exports.createJournal = async (req, res) => {
  try {
    const data = parseFormData(req.body);
    data.author = req.user._id;

    // Handle cover image
    if (req.files?.coverImage?.[0]) {
      data.coverImage = req.files.coverImage[0].path;
    }

    // Handle photos
    if (req.files?.photos) {
      data.photos = req.files.photos.map(file => ({
        src: file.path,
        vibes: [],
        caption: '',
        details: '',
      }));
    }

    const journal = await Journal.create(data);
    const populated = await Journal.findById(journal._id)
      .populate('author', 'name avatar')
      .lean({ virtuals: true });

    res.status(201).json({
      ...populated,
      budgetFormatted: `₹${(populated.totalBudget || 0).toLocaleString('en-IN')}`,
    });
  } catch (error) {
    console.error('createJournal error:', error);
    res.status(500).json({ message: 'Server error creating journal.' });
  }
};


/**
 * PUT /api/journals/:id
 * Update own journal (edit or auto-save draft).
 * Requires auth.
 */
exports.updateJournal = async (req, res) => {
  try {
    const journal = await Journal.findById(req.params.id);

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found.' });
    }

    // Only author can edit
    if (journal.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this journal.' });
    }

    const data = parseFormData(req.body);

    // Handle cover image update
    if (req.files?.coverImage?.[0]) {
      // Delete old Cloudinary image if exists
      if (journal.coverImage) {
        const publicId = extractPublicId(journal.coverImage);
        if (publicId) await cloudinary.uploader.destroy(publicId).catch(() => {});
      }
      data.coverImage = req.files.coverImage[0].path;
    }

    // Handle photos update
    if (req.files?.photos) {
      const newPhotos = req.files.photos.map(file => ({
        src: file.path,
        vibes: [],
        caption: '',
        details: '',
      }));
      // Merge with existing photos from body or append
      if (data.photos) {
        data.photos = [...data.photos, ...newPhotos];
      } else {
        data.photos = [...(journal.photos || []), ...newPhotos];
      }
    }

    // Apply updates
    Object.assign(journal, data);
    await journal.save();

    const populated = await Journal.findById(journal._id)
      .populate('author', 'name avatar')
      .lean({ virtuals: true });

    res.json({
      ...populated,
      budgetFormatted: `₹${(populated.totalBudget || 0).toLocaleString('en-IN')}`,
    });
  } catch (error) {
    console.error('updateJournal error:', error);
    res.status(500).json({ message: 'Server error updating journal.' });
  }
};


/**
 * PUT /api/journals/:id/publish
 * Publish a draft journal.
 * Requires auth.
 */
exports.publishJournal = async (req, res) => {
  try {
    const journal = await Journal.findById(req.params.id);

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found.' });
    }

    if (journal.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized.' });
    }

    journal.status = 'published';
    if (req.body.shareWithCommunity !== undefined) {
      journal.shareWithCommunity = req.body.shareWithCommunity;
    }
    // publishedAt is set automatically by pre-save hook
    await journal.save();

    const populated = await Journal.findById(journal._id)
      .populate('author', 'name avatar')
      .lean({ virtuals: true });

    res.json({
      ...populated,
      budgetFormatted: `₹${(populated.totalBudget || 0).toLocaleString('en-IN')}`,
    });
  } catch (error) {
    console.error('publishJournal error:', error);
    res.status(500).json({ message: 'Server error publishing journal.' });
  }
};


/**
 * DELETE /api/journals/:id
 * Delete own journal + Cloudinary images.
 * Requires auth.
 */
exports.deleteJournal = async (req, res) => {
  try {
    const journal = await Journal.findById(req.params.id);

    if (!journal) {
      return res.status(404).json({ message: 'Journal not found.' });
    }

    if (journal.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized.' });
    }

    // Delete Cloudinary assets
    const imagesToDelete = [];
    if (journal.coverImage) {
      const pid = extractPublicId(journal.coverImage);
      if (pid) imagesToDelete.push(pid);
    }
    if (journal.photos) {
      journal.photos.forEach(p => {
        const pid = extractPublicId(p.src);
        if (pid) imagesToDelete.push(pid);
      });
    }

    // Delete images in parallel (don't block on failure)
    await Promise.allSettled(
      imagesToDelete.map(pid => cloudinary.uploader.destroy(pid))
    );

    await Journal.findByIdAndDelete(req.params.id);
    res.json({ message: 'Journal deleted successfully.' });
  } catch (error) {
    console.error('deleteJournal error:', error);
    res.status(500).json({ message: 'Server error deleting journal.' });
  }
};


// ── Helpers ──

/**
 * Parse JSON string fields from FormData into proper types.
 */
function parseFormData(body) {
  const data = { ...body };

  // Parse JSON string fields
  const jsonFields = ['transport', 'budgetBreakdown', 'greenFlags', 'redFlags', 'photos'];
  jsonFields.forEach(field => {
    if (typeof data[field] === 'string') {
      try {
        data[field] = JSON.parse(data[field]);
      } catch (e) {
        // Leave as-is if not valid JSON
      }
    }
  });

  // Parse boolean
  if (typeof data.shareWithCommunity === 'string') {
    data.shareWithCommunity = data.shareWithCommunity === 'true';
  }

  return data;
}

/**
 * Extract Cloudinary public_id from a URL.
 * e.g. "https://res.cloudinary.com/.../vibecheck/abc123.jpg" → "vibecheck/abc123"
 */
function extractPublicId(url) {
  if (!url || !url.includes('cloudinary')) return null;
  try {
    const parts = url.split('/');
    const uploadIdx = parts.indexOf('upload');
    if (uploadIdx === -1) return null;
    // Skip version segment (v1234567890)
    const pathAfterUpload = parts.slice(uploadIdx + 1).join('/');
    const withoutVersion = pathAfterUpload.replace(/^v\d+\//, '');
    // Remove file extension
    return withoutVersion.replace(/\.[^.]+$/, '');
  } catch {
    return null;
  }
}
