
const mongoose = require("mongoose");

const itemProgressSchema = new mongoose.Schema(
  {
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    status: {
      type: String,
      enum: ["learning", "learned", "needs_revision"],
      default: "learning",
    },

    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const progressSchema = new mongoose.Schema(
  {
    // User who owns this progress
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // JLPT level
    level: {
      type: String,
      enum: ["N5", "N4", "N3", "N2", "N1"],
      required: true,
    },

    // Learning category
    category: {
      type: String,
      enum: ["vocabulary", "grammar", "kanji"],
      required: true,
    },

    // Lesson number
    lessonNumber: {
      type: Number,
      required: true,
      min: 1,
    },

    // Individual item progress
    items: {
      type: [itemProgressSchema],
      default: [],
    },

    // Overall lesson status
    status: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      default: "not_started",
    },

    lastStudiedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate progress documents for the same lesson
progressSchema.index(
  {
    user: 1,
    level: 1,
    category: 1,
    lessonNumber: 1,
  },
  { unique: true }
);

const Progress = mongoose.model("Progress", progressSchema);

module.exports = Progress;
