// 📁 middleware/authMiddleware.js
// ---------------------------------------------------
// 🔐 JWT Authentication Middleware (ES6 + try/catch)
// ---------------------------------------------------

import jwt from "jsonwebtoken";
import dotenv from "dotenv";

// ✅ Load environment variables
dotenv.config();

/**
 * ✅ Authentication Middleware
 * This middleware verifies if a valid JWT is provided in the "Authorization" header.
 * - If valid → request continues
 * - If invalid or missing → request is blocked with 401 or 403
 */

const authMiddleware = (req, res, next) => {
  try {
    // 1️⃣ Get token from the "Authorization" header
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Format: "Bearer <token>"

    // 2️⃣ If no token, block the request
    if (!token) {
      return res.status(401).json({ message: "❌ Access denied. Token missing." });
    }

    // 3️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "default_secret_key");

    // 4️⃣ Save user info to request object (optional but useful for controllers)
    req.user = decoded;

    // 5️⃣ Continue to the next middleware or route
    next();
  } catch (error) {
    console.error("🔥 JWT verification failed:", error.message);
    return res.status(403).json({ message: "❌ Invalid or expired token." });
  }
};

export default authMiddleware;
