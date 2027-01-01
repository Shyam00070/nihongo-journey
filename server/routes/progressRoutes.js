

const express = require("express");
const router = express.Router();

const {
  completeLesson,
  updateItemProgress,
  getMyProgress,
  getLevelProgress,
} = require("../controllers/progressController");

const authMiddleware = require("../middleware/authMiddleware");

// All routes require authentication
router.use(authMiddleware);

// Complete a lesson
router.post("/complete", completeLesson);

// Update individual vocabulary, grammar or kanji progress
router.post("/item", updateItemProgress);

// Get all progress of logged-in user
router.get("/me", getMyProgress);

// Get progress for a particular JLPT level
router.get("/:level", getLevelProgress);

module.exports = router;
