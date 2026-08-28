const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  avatar: String,
  rating: { type: Number, min: 1, max: 10 },
  comment: String
}, { timestamps: true });

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  year: Number,
  duration: String,
  rating: { type: Number, default: 0, min: 0, max: 10 },
  numReviews: { type: Number, default: 0 },
  plot: String,
  genres: [String],
  cast: [{
    name: String,
    character: String,
    photo: String
  }],
  director: String,
  language: { type: String, default: 'English' },
  poster: String,
  backdrop: String,
  trailer: String,
  streamUrl: String,
  downloadUrl: String,
  downloadFormats: [{ format: String, size: String, url: String }],
  subtitles: [{ language: String, url: String }],
  audioTracks: [{ language: String }],
  quality: { type: String, enum: ['SD', 'HD', 'FHD', '4K'], default: 'HD' },
  views: { type: Number, default: 0 },
  downloads: { type: Number, default: 0 },
  isTrending: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  reviews: [reviewSchema]
}, { timestamps: true });

// Auto-generate slug from title
movieSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();
  }
  next();
});

module.exports = mongoose.model('Movie', movieSchema);
