
const mongoose = require("mongoose");
const Progress = require("../models/Progress");

// Supported JLPT levels
const validLevels = ["N5", "N4", "N3", "N2", "N1"];

// Supported learning categories
const validCategories = [
  "vocabulary",
  "grammar",
  "kanji",
];

// Supported item statuses
const validItemStatuses = [
  "learning",
  "learned",
  "needs_revision",
];


// 1. Complete a lesson
const completeLesson = async (req, res) => {
  try {
    const { level, category, lessonNumber } = req.body;
    const userId = req.user.id;

    if (!level || !category || lessonNumber === undefined) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    if (!validLevels.includes(level)) {
      return res.status(400).json({
        message: "Invalid JLPT level",
      });
    }

    if (!validCategories.includes(category)) {
      return res.status(400).json({
        message: "Invalid learning category",
      });
    }

    if (
      !Number.isInteger(lessonNumber) ||
      lessonNumber < 1
    ) {
      return res.status(400).json({
        message: "Invalid lesson number",
      });
    }

    const progress = await Progress.findOneAndUpdate(
      {
        user: userId,
        level,
        category,
        lessonNumber,
      },
      {
        $set: {
          status: "completed",
          completedAt: new Date(),
          lastStudiedAt: new Date(),
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      message: "Lesson completed successfully!",
      progress,
    });

  } catch (error) {
    console.error("Complete lesson error:", error);

    return res.status(500).json({
      message: "Something went wrong while completing the lesson",
    });
  }
};


// 2. Update individual item progress
const updateItemProgress = async (req, res) => {
  try {
    const {
      level,
      category,
      lessonNumber,
      itemId,
      status,
    } = req.body;

    const userId = req.user.id;

    if (
      !level ||
      !category ||
      lessonNumber === undefined ||
      !itemId ||
      !status
    ) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    if (!validLevels.includes(level)) {
      return res.status(400).json({
        message: "Invalid JLPT level",
      });
    }

    if (!validCategories.includes(category)) {
      return res.status(400).json({
        message: "Invalid learning category",
      });
    }

    if (
      !Number.isInteger(lessonNumber) ||
      lessonNumber < 1
    ) {
      return res.status(400).json({
        message: "Invalid lesson number",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(itemId)) {
      return res.status(400).json({
        message: "Invalid item ID",
      });
    }

    if (!validItemStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid item status",
      });
    }

    let progress = await Progress.findOne({
      user: userId,
      level,
      category,
      lessonNumber,
    });

    // Create progress document if it doesn't exist
    if (!progress) {
      progress = new Progress({
        user: userId,
        level,
        category,
        lessonNumber,
        status: "in_progress",
        items: [],
      });
    }

    // Check if item already exists
    const existingItem = progress.items.find(
      (item) => item.itemId.toString() === itemId
    );

    if (existingItem) {
      existingItem.status = status;
      existingItem.updatedAt = new Date();
    } else {
      progress.items.push({
        itemId,
        status,
        updatedAt: new Date(),
      });
    }

    // Update lesson activity
    progress.status = "in_progress";
    progress.lastStudiedAt = new Date();

    // Item changes invalidate previous completion
    progress.completedAt = null;

    await progress.save();

    return res.status(200).json({
      message: "Item progress updated successfully!",
      progress,
    });

  } catch (error) {
    console.error("Update item progress error:", error);

    return res.status(500).json({
      message: "Something went wrong while updating item progress",
    });
  }
};


// 3. Get all progress of logged-in user
const getMyProgress = async (req, res) => {
  try {
    const userId = req.user.id;

    const progress = await Progress.find({
      user: userId,
    }).sort({
      level: 1,
      category: 1,
      lessonNumber: 1,
    });

    return res.status(200).json({
      message: "Progress fetched successfully",
      progress,
    });

  } catch (error) {
    console.error("Get my progress error:", error);

    return res.status(500).json({
      message: "Unable to fetch progress",
    });
  }
};


// 4. Get progress for a particular JLPT level
const getLevelProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const level = req.params.level.toUpperCase();

    if (!validLevels.includes(level)) {
      return res.status(400).json({
        message: "Invalid JLPT level",
      });
    }

    const progress = await Progress.find({
      user: userId,
      level,
    }).sort({
      category: 1,
      lessonNumber: 1,
    });

    return res.status(200).json({
      message: `${level} progress fetched successfully`,
      progress,
    });

  } catch (error) {
    console.error("Get level progress error:", error);

    return res.status(500).json({
      message: "Unable to fetch progress",
    });
  }
};


// Export controllers
module.exports = {
  completeLesson,
  updateItemProgress,
  getMyProgress,
  getLevelProgress,
};
