// 📁 routes/authRoutes.js
// ---------------------------------------------------
// 🔐 Authentication Routes - Register, Login, Profile, Delete, HEAD, OPTIONS (ES6 + try/catch)
// ---------------------------------------------------

import express from "express";
import * as authController from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: User registration, login, and profile routes
 */

// ✅ Register a new user
router.post("/register", async (req, res, next) => {
  try {
    await authController.registerUser(req, res);
  } catch (error) {
    console.error("🔥 Error in /register:", error.message);
    next(error);
  }
});

// ✅ Login user
router.post("/login", async (req, res, next) => {
  try {
    await authController.loginUser(req, res);
  } catch (error) {
    console.error("🔥 Error in /login:", error.message);
    next(error);
  }
});

// ✅ Get user profile (Protected)
router.get("/profile", authMiddleware, async (req, res, next) => {
  try {
    await authController.getProfile(req, res);
  } catch (error) {
    console.error("🔥 Error in /profile:", error.message);
    next(error);
  }
});

// ✅ Delete user account (Protected)
router.delete("/delete", authMiddleware, async (req, res, next) => {
  try {
    await authController.deleteAccount(req, res);
  } catch (error) {
    console.error("🔥 Error in /delete:", error.message);
    next(error);
  }
});

// ✅ HEAD - Get metadata (e.g., total users)
router.head("/", async (req, res, next) => {
  try {
    await authController.getAuthMetadata(req, res);
  } catch (error) {
    console.error("🔥 Error in HEAD /auth:", error.message);
    next(error);
  }
});

// ✅ OPTIONS - Return supported HTTP methods
router.options("/", async (req, res, next) => {
  try {
    await authController.getAuthOptions(req, res);
  } catch (error) {
    console.error("🔥 Error in OPTIONS /auth:", error.message);
    next(error);
  }
});

export default router;

