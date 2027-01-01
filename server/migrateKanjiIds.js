const dns = require("node:dns");

// Use reliable public DNS servers
dns.setServers([
  "8.8.8.8",
  "1.1.1.1"
]);
const mongoose = require("mongoose");
require("dotenv").config();

const migrateKanjiIds = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Access raw MongoDB collection
    const collection = mongoose.connection.collection("kanjis");

    const lessons = await collection.find({}).toArray();

    let updatedLessons = 0;
    let updatedItems = 0;

    for (const lesson of lessons) {
      let changed = false;

      const updatedKanji = lesson.kanji.map((item) => {
        if (!item._id) {
          item._id = new mongoose.Types.ObjectId();

          updatedItems++;
          changed = true;
        }

        return item;
      });

      if (changed) {
        await collection.updateOne(
          { _id: lesson._id },
          {
            $set: {
              kanji: updatedKanji,
            },
          }
        );

        updatedLessons++;
      }
    }

    console.log("Kanji migration completed!");
    console.log("Total lessons:", lessons.length);
    console.log("Updated lessons:", updatedLessons);
    console.log("Updated kanji items:", updatedItems);

  } catch (error) {
    console.error("Kanji migration error:", error);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
};

migrateKanjiIds();
