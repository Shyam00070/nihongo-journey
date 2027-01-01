const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // 1. Get token first
    const token = req.cookies?.token;

    // 2. Check token
    if (!token) {
      return res.status(401).json({
        message: "Please login first",
      });
    }

    // 3. Debug information
    console.log("Token type:", typeof token);
    console.log("Token parts:", token.split(".").length);

    // 4. Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("JWT verified:", decoded);

    // 5. Attach user information
    req.user = decoded;

    // 6. Continue to controller
    next();

  } catch (error) {
    console.log("JWT verification error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;