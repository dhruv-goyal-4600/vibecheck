const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name:              { type: String, required: true, trim: true },
  email:             { type: String, required: true, unique: true, lowercase: true },
  password:          { type: String },                              // optional for Google users
  avatar:            { type: String, default: '' },
  bio:               { type: String, default: '' },
  memberSince:       { type: Date, default: Date.now },

  // ── Auth Provider ──
  authProvider:      { type: String, enum: ['local', 'google'], default: 'local' },
  googleId:          { type: String, default: null, sparse: true },

  // ── Saved/Bookmarked Journals ──
  savedJournals:     [{ type: mongoose.Schema.Types.ObjectId, ref: 'Journal' }],

  // ── Gamification Stats ──
  totalKm:           { type: Number, default: 0 },
  continentsVisited: [{ type: String, enum: [
                         'Asia', 'Europe', 'Africa', 'North America',
                         'South America', 'Oceania', 'Antarctica'
                     ]}],

}, { timestamps: true });

// ── Indexes ──
userSchema.index({ email: 1 });
userSchema.index({ googleId: 1 }, { sparse: true });

// ── Pre-save: hash password for local users ──
userSchema.pre('save', async function(next) {
  // Only hash if password exists and was modified (local auth)
  if (!this.password || !this.isModified('password')) return next();
  
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ── Compare password for login ──
userSchema.methods.comparePassword = async function(candidatePassword) {
  if (!this.password) return false; // Google-only users have no password
  return bcrypt.compare(candidatePassword, this.password);
};

// ── Strip password from JSON output ──
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
