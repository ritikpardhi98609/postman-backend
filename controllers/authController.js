// 📁 controllers/authController.js
// ---------------------------------------------------
// 🔐 Handles user authentication (Register, Login, Profile, Delete, Metadata, Options)
// ---------------------------------------------------

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

// ✅ REGISTER USER
export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // 🔎 Check if user already exists
    db.query("SELECT * FROM Users WHERE email = ?", [email], async (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.length > 0) {
        return res.status(409).json({ message: "❌ User with this email already exists." });
      }

      // 🔐 Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // 📝 Insert user into database
      db.query(
        "INSERT INTO Users (username, email, password_hash) VALUES (?, ?, ?)",
        [username, email, hashedPassword],
        (err, result) => {
          if (err) return res.status(500).json({ error: err.message });

          return res.status(201).json({
            message: "✅ User registered successfully!",
            user_id: result.insertId,
          });
        }
      );
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ✅ LOGIN USER
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    db.query("SELECT * FROM Users WHERE email = ?", [email], async (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.length === 0) {
        return res.status(401).json({ message: "❌ Invalid email or password." });
      }

      const user = result[0];
      const isMatch = await bcrypt.compare(password, user.password_hash);

      if (!isMatch) {
        return res.status(401).json({ message: "❌ Invalid email or password." });
      }

      // 🔑 Create JWT token
      const token = jwt.sign(
        { user_id: user.user_id, username: user.username, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      return res.status(200).json({
        message: "✅ Login successful!",
        token,
        user: {
          id: user.user_id,
          username: user.username,
          email: user.email,
        },
      });
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ✅ GET CURRENT USER PROFILE (Protected Route)
export const getProfile = async (req, res) => {
  try {
    const userId = req.user.user_id;

    db.query(
      "SELECT user_id, username, email, created_at FROM Users WHERE user_id = ?",
      [userId],
      (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        if (result.length === 0) {
          return res.status(404).json({ message: "❌ User not found." });
        }

        return res.status(200).json({
          message: "✅ User profile fetched successfully!",
          user: result[0],
        });
      }
    );
  } catch (error) {
    console.error("Profile Error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ✅ DELETE USER ACCOUNT (Protected)
export const deleteAccount = async (req, res) => {
  try {
    const userId = req.user.user_id;

    db.query("DELETE FROM Users WHERE user_id = ?", [userId], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "❌ User not found." });
      }

      res.status(200).json({ message: "✅ Account deleted successfully." });
    });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ✅ HEAD - Return metadata (Total users)
export const getAuthMetadata = (req, res) => {
  try {
    db.query("SELECT COUNT(*) AS total FROM Users", (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.set("X-Total-Users", result[0].total);
      res.status(200).end();
    });
  } catch (error) {
    console.error("Metadata Error:", error);
    res.status(500).end();
  }
};

// ✅ OPTIONS - Return supported HTTP methods
export const getAuthOptions = (req, res) => {
  try {
    res.set("Allow", "POST, GET, DELETE, HEAD, OPTIONS");
    res.status(200).end();
  } catch (error) {
    console.error("Options Error:", error);
    res.status(500).end();
  }
};
