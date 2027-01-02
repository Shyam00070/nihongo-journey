const express = require("express");
const mongoose = require("mongoose");
const dns = require("dns");
const cors = require("cors");
const cookieParser = require("cookie-parser");

require("dotenv").config();

const Lesson = require("./models/Lesson");
const Grammar = require("./models/n5grammar");
const Kanji = require("./models/n5kanji");

const authRoutes = require("./routes/authRoutes");
const progressRoutes = require("./routes/progressRoutes");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

// 1. CORS configuration
const allowedOrigins = [
  "http://localhost:5173",
  "https://nihongo-journey-psi.vercel.app",
  process.env.FRONTEND_URL?.replace(/\/$/, ""),
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      if (
        allowedOrigins.includes(origin) ||
        origin.endsWith(".vercel.app")
      ) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// 2. API routes
app.use("/api/auth", authRoutes);
app.use("/api/progress", progressRoutes);

// 3. Backend health check
app.get("/", (req, res) => {
  res.json({
    message: "Nihongo Journey backend is running!",
    status: "success",
  });
});

// 4. Vocabulary routes
app.get("/api/lessons/:level", async (req, res) => {
  try {
    const lessons = await Lesson.find({
      level: req.params.level.toUpperCase(),
    }).sort({ lessonNumber: 1 });

    res.json(lessons);
  } catch (error) {
    console.error("Vocabulary error:", error.message);
    res.status(500).json({ message: "Could not get lessons" });
  }
});

app.get("/api/lessons/:level/:lessonNumber", async (req, res) => {
  try {
    const lesson = await Lesson.findOne({
      level: req.params.level.toUpperCase(),
      lessonNumber: Number(req.params.lessonNumber),
    });

    if (!lesson) {
      return res.status(404).json({ message: "Lesson not found" });
    }

    res.json(lesson);
  } catch (error) {
    console.error("Vocabulary lesson error:", error.message);
    res.status(500).json({ message: "Could not get lesson" });
  }
});

// 5. Grammar routes
app.get("/api/grammar/:level", async (req, res) => {
  try {
    const grammar = await Grammar.find({
      level: req.params.level.toUpperCase(),
    }).sort({ lessonNumber: 1 });

    res.json(grammar);
  } catch (error) {
    console.error("Grammar error:", error.message);
    res.status(500).json({ message: "Could not get grammar lessons" });
  }
});

app.get("/api/grammar/:level/:lessonNumber", async (req, res) => {
  try {
    const grammar = await Grammar.findOne({
      level: req.params.level.toUpperCase(),
      lessonNumber: Number(req.params.lessonNumber),
    });

    if (!grammar) {
      return res.status(404).json({
        message: "Grammar lesson not found",
      });
    }

    res.json(grammar);
  } catch (error) {
    console.error("Grammar lesson error:", error.message);
    res.status(500).json({
      message: "Could not get grammar lesson",
    });
  }
});

// 6. Kanji routes
app.get("/api/kanji/:level", async (req, res) => {
  try {
    const kanji = await Kanji.find({
      level: req.params.level.toUpperCase(),
    }).sort({ lessonNumber: 1 });

    res.json(kanji);
  } catch (error) {
    console.error("Kanji error:", error.message);
    res.status(500).json({ message: "Could not get kanji lessons" });
  }
});

app.get("/api/kanji/:level/:lessonNumber", async (req, res) => {
  try {
    const kanji = await Kanji.findOne({
      level: req.params.level.toUpperCase(),
      lessonNumber: Number(req.params.lessonNumber),
    });

    if (!kanji) {
      return res.status(404).json({
        message: "Kanji lesson not found",
      });
    }

    res.json(kanji);
  } catch (error) {
    console.error("Kanji lesson error:", error.message);
    res.status(500).json({
      message: "Could not get kanji lesson",
    });
  }
});

// 7. Database health check
app.get("/api/health", (req, res) => {
  res.json({
    server: "running",
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
  });
});

// 8. Connect MongoDB and start server
const PORT = process.env.PORT || 5000;

if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is missing from environment variables");
  process.exit(1);
}

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  });