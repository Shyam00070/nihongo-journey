
const mongoose = require("mongoose");

// Create a schema for individual grammar items
const grammarItemSchema = new mongoose.Schema(
  {},
  { strict: false }
);

const grammarSchema = new mongoose.Schema({
  level: {
    type: String,
    required: true,
  },

  lessonNumber: {
    type: Number,
    required: true,
  },

  title: {
    type: String,
    required: true,
  },

  grammar: {
    type: [grammarItemSchema],
    required: true,
  },
});

module.exports = mongoose.model("Grammar", grammarSchema);
