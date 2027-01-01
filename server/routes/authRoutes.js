
const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  getMe,
  logout,
  googleLogin
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.post("/google", googleLogin);
router.get("/me", authMiddleware, getMe);
router.post("/logout", logout);

module.exports = router;
