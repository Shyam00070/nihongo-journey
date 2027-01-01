
const mongoose = require("mongoose");
const dns = require("dns");
const path = require("path");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const Lesson = require("./models/Lesson");

const migrateVocabularyIds = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Read raw MongoDB documents
    const lessons = await Lesson.collection.find({}).toArray();

    let updatedLessons = 0;
    let updatedWords = 0;

    for (const lesson of lessons) {
      let changed = false;

      const vocabulary = (lesson.vocabulary || []).map((word) => {
        if (!word._id) {
          word._id = new mongoose.Types.ObjectId();
          updatedWords++;
          changed = true;
        }

        return word;
      });

      if (changed) {
        await Lesson.collection.updateOne(
          { _id: lesson._id },
          { $set: { vocabulary } }
        );

        updatedLessons++;
      }
    }

    console.log("Migration completed!");
    console.log("Total lessons:", lessons.length);
    console.log("Updated lessons:", updatedLessons);
    console.log("Updated vocabulary words:", updatedWords);

  } catch (error) {
    console.error("Migration error:", error);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
};

migrateVocabularyIds();
