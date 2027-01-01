
const mongoose = require("mongoose");

const kanjiItemSchema = new mongoose.Schema(
  {},
  { strict: false }
);

const kanjiSchema = new mongoose.Schema({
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

  kanji: {
    type: [kanjiItemSchema],
    required: true,
  },
});

module.exports = mongoose.model("Kanji", kanjiSchema);
