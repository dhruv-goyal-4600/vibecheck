const User = require('../models/User');
const Journal = require('../models/Journal');


/**
 * GET /api/users/:id/profile
 * Public profile — user info + stats + published journals.
 * Optional auth: if viewing own profile, includes draft count.
 */
exports.getProfile = async (req, res) => {
  try {
    const profileId = req.params.id;
    const user = await User.findById(profileId).select('-password -savedJournals');

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const isOwnProfile = req.user && req.user._id.toString() === profileId;

    // Build journal filter
    const journalFilter = { author: profileId };
    if (!isOwnProfile) {
      journalFilter.status = 'published';
      journalFilter.shareWithCommunity = true;
    }

    const journals = await Journal.find(journalFilter)
      .select('title location coverImage summary totalBudget status publishedAt updatedAt')
      .sort({ publishedAt: -1, updatedAt: -1 })
      .lean({ virtuals: true });

    const journalsWithFormatted = journals.map(j => ({
      ...j,
      budgetFormatted: `₹${(j.totalBudget || 0).toLocaleString('en-IN')}`,
    }));

    // Compute stats
    const publishedJournals = await Journal.find({ author: profileId, status: 'published' });
    const uniqueLocations = [...new Set(publishedJournals.map(j => j.location))];

    const stats = {
      totalJournals: publishedJournals.length,
      uniqueLocations,
    };

    // Only include draft count for own profile
    if (isOwnProfile) {
      stats.totalDrafts = await Journal.countDocuments({ author: profileId, status: 'draft' });
    }

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        avatar: user.avatar,
        bio: user.bio,
        memberSince: user.memberSince,
        totalKm: user.totalKm,
        continentsVisited: user.continentsVisited,
      },
      stats,
      journals: journalsWithFormatted,
    });
  } catch (error) {
    console.error('getProfile error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.status(500).json({ message: 'Server error.' });
  }
};


/**
 * GET /api/users/me/profile
 * Own profile shortcut — redirects logic to getProfile with own ID.
 */
exports.getMyProfile = async (req, res) => {
  req.params.id = req.user._id.toString();
  return exports.getProfile(req, res);
};


/**
 * PUT /api/users/me
 * Update own profile (name, bio, avatar).
 */
exports.updateProfile = async (req, res) => {
  try {
    const { name, bio } = req.body;
    const updates = {};

    if (name) updates.name = name;
    if (bio !== undefined) updates.bio = bio;

    // Handle avatar upload
    if (req.file) {
      updates.avatar = req.file.path; // Cloudinary URL
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    res.json({ user });
  } catch (error) {
    console.error('updateProfile error:', error);
    res.status(500).json({ message: 'Server error updating profile.' });
  }
};


/**
 * GET /api/users/me/saved
 * Get saved/bookmarked journals (populated).
 */
exports.getSavedJournals = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: 'savedJournals',
        select: 'title location coverImage summary totalBudget publishedAt author rotate',
        populate: { path: 'author', select: 'name avatar' },
      });

    const journals = (user.savedJournals || []).map(j => {
      const obj = j.toObject({ virtuals: true });
      return {
        ...obj,
        budgetFormatted: `₹${(obj.totalBudget || 0).toLocaleString('en-IN')}`,
        isSaved: true,
      };
    });

    res.json({ journals });
  } catch (error) {
    console.error('getSavedJournals error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};


/**
 * POST /api/users/me/saved/:journalId
 * Bookmark a journal.
 */
exports.saveJournal = async (req, res) => {
  try {
    const { journalId } = req.params;

    // Verify journal exists
    const journal = await Journal.findById(journalId);
    if (!journal) {
      return res.status(404).json({ message: 'Journal not found.' });
    }

    // Add to savedJournals (avoid duplicates)
    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { savedJournals: journalId },
    });

    res.json({ message: 'Journal saved.', journalId });
  } catch (error) {
    console.error('saveJournal error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};


/**
 * DELETE /api/users/me/saved/:journalId
 * Remove bookmark.
 */
exports.unsaveJournal = async (req, res) => {
  try {
    const { journalId } = req.params;

    await User.findByIdAndUpdate(req.user._id, {
      $pull: { savedJournals: journalId },
    });

    res.json({ message: 'Journal removed from saved.', journalId });
  } catch (error) {
    console.error('unsaveJournal error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};
