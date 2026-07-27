const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
  // User Information
  userId: {
    type: String,
    default: 'anonymous',
    index: true
  },

  // Original Content
  originalText: {
    type: String,
    required: [true, 'Original text is required'],
    trim: true,
    maxLength: [5000, 'Text cannot exceed 5000 characters']
  },

  // Toxicity Analysis
  toxicityScore: {
    type: Number,
    required: [true, 'Toxicity score is required'],
    min: [0, 'Toxicity score cannot be negative'],
    max: [100, 'Toxicity score cannot exceed 100'],
    index: true
  },

  sentiment: {
    type: String,
    enum: {
      values: ['positive', 'negative', 'neutral'],
      message: '{VALUE} is not a valid sentiment'
    },
    default: 'neutral',
    index: true
  },

  toxicWords: {
    type: [String],
    default: []
  },

  // Category Breakdown
  categories: {
    hateSpeech: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    bullying: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    harassment: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    spam: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    profanity: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },

  // AI Rewrite
  cleanRewrite: {
    type: String,
    trim: true,
    maxLength: [5000, 'Rewrite cannot exceed 5000 characters']
  },

  // Image Data
  imageUrl: {
    type: String,
    default: null
  },

  extractedText: {
    type: String,
    default: null,
    trim: true
  },

  // Metadata
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },

  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  collection: 'comments'
});

// Compound indexes for common queries
CommentSchema.index({ toxicityScore: -1, createdAt: -1 });
CommentSchema.index({ sentiment: 1, createdAt: -1 });
CommentSchema.index({ userId: 1, createdAt: -1 });

// Virtual for toxicity level
CommentSchema.virtual('toxicityLevel').get(function() {
  if (this.toxicityScore < 30) return 'low';
  if (this.toxicityScore < 60) return 'medium';
  return 'high';
});

// Pre-save middleware
CommentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Methods
CommentSchema.methods.getFormattedDate = function() {
  return this.createdAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Static methods
CommentSchema.statics.findByToxicityLevel = function(level) {
  const ranges = {
    low: { $lt: 30 },
    medium: { $gte: 30, $lt: 60 },
    high: { $gte: 60 }
  };
  return this.find({ toxicityScore: ranges[level] });
};

CommentSchema.statics.getStatistics = async function() {
  const stats = await this.aggregate([
    {
      $group: {
        _id: null,
        totalComments: { $sum: 1 },
        avgToxicity: { $avg: '$toxicityScore' },
        maxToxicity: { $max: '$toxicityScore' },
        minToxicity: { $min: '$toxicityScore' }
      }
    }
  ]);
  return stats[0] || {};
};

// Prevent model overwrite in serverless
module.exports = mongoose.models.Comment || mongoose.model('Comment', CommentSchema);