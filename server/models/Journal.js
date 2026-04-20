const mongoose = require('mongoose');

const journalSchema = new mongoose.Schema({
  // ── Author ──
  author:              { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // ── Status & Visibility ──
  status:              { type: String, enum: ['draft', 'published'], default: 'draft' },
  shareWithCommunity:  { type: Boolean, default: true },
  publishedAt:         { type: Date, default: null },

  // ── Core Content ──
  title:               { type: String, required: true },
  location:            { type: String, required: true },
  category:            { type: String, enum: [
                           'Solo Wander', 'Weekend Getaway', 'Luxury Escape',
                           'Foodie Trail', 'Budget Backpacker', 'Other'
                       ], default: 'Solo Wander' },
  coverImage:          { type: String, default: '' },
  summary:             { type: String, default: '' },

  // ── Dates ──
  startDate:           { type: Date },
  endDate:             { type: Date },

  // ── Transport ──
  transport:           [{ type: String, enum: [
                           'Plane', 'Train', 'Bus', 'Car',
                           'Ferry', 'Scooter', 'Bicycle', 'On Foot', 'Other'
                       ]}],

  // ── Budget (₹ INR) ──
  budgetBreakdown:     [{
    category:          { type: String, required: true },
    amount:            { type: Number, required: true, min: 0 },
  }],
  totalBudget:         { type: Number, default: 0 },

  // ── Vibes ──
  initialVibe:         { type: String },
  finalEnergy:         { type: String },

  // ── Photos / Milestones ──
  photos:              [{
    src:               { type: String },
    vibes:             [String],
    caption:           { type: String },
    details:           { type: String },
  }],

  // ── Green & Red Flags ──
  greenFlags:          [String],
  redFlags:            [String],

  // ── Display ──
  rotate:              { type: String, enum: ['left', 'right'], default: 'left' },

}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });


// ── Virtual: formatted budget string ──
journalSchema.virtual('budgetFormatted').get(function() {
  return `₹${(this.totalBudget || 0).toLocaleString('en-IN')}`;
});


// ── Pre-save: compute totalBudget + set publishedAt ──
journalSchema.pre('save', function(next) {
  this.totalBudget = (this.budgetBreakdown && this.budgetBreakdown.length > 0)
    ? this.budgetBreakdown.reduce((sum, item) => sum + (item.amount || 0), 0)
    : 0;

  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }

  next();
});


// ── Indexes ──
journalSchema.index({ status: 1, shareWithCommunity: 1, publishedAt: -1 });
journalSchema.index({ author: 1, status: 1 });
journalSchema.index({ category: 1 });
journalSchema.index({ title: 'text', location: 'text', summary: 'text' });

module.exports = mongoose.model('Journal', journalSchema);
