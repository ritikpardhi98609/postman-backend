import db from "../config/db.js";
import bcrypt from "bcryptjs";

/**
 * 🧩 Get all users
 */
export const getAllUsers = async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT user_id, username, email, created_at FROM Users"
    );

    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: rows,
    });
  } catch (error) {
    console.error("❌ Error fetching users:", error);
    res
      .status(500)
      .json({ success: false, message: "Database query failed", error: error.message });
  }
};

/**
 * 🧩 Create a new user
 */
export const createUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.execute(
      "INSERT INTO Users (username, email, password_hash) VALUES (?, ?, ?)",
      [username, email, hashedPassword]
    );

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: { user_id: result.insertId, username, email },
    });
  } catch (error) {
    console.error("❌ Error creating user:", error);
    res
      .status(500)
      .json({ success: false, message: "Database insert failed", error: error.message });
  }
};

/**
 * 🧩 Get a single user by ID
 */
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute(
      "SELECT user_id, username, email, created_at FROM Users WHERE user_id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("❌ Error fetching user:", error);
    res
      .status(500)
      .json({ success: false, message: "Database query failed", error: error.message });
  }
};

/**
 * 🧩 Update user details (full update)
 */
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.execute(
      "UPDATE Users SET username = ?, email = ?, password_hash = ? WHERE user_id = ?",
      [username, email, hashedPassword, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, message: "User updated successfully" });
  } catch (error) {
    console.error("❌ Error updating user:", error);
    res
      .status(500)
      .json({ success: false, message: "Database update failed", error: error.message });
  }
};

/**
 * 🧩 Partially update user details (PATCH)
 */
export const updateUserPartial = async (req, res) => {
  try {
    const { id } = req.params;
    const fields = req.body;

    if (Object.keys(fields).length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "At least one field is required" });
    }

    if (fields.password) {
      fields.password_hash = await bcrypt.hash(fields.password, 10);
      delete fields.password;
    }

    const setClause = Object.keys(fields)
      .map((key) => `${key} = ?`)
      .join(", ");
    const values = Object.values(fields);

    const [result] = await db.execute(
      `UPDATE Users SET ${setClause} WHERE user_id = ?`,
      [...values, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User partially updated successfully",
    });
  } catch (error) {
    console.error("❌ Error partially updating user:", error);
    res
      .status(500)
      .json({ success: false, message: "Database update failed", error: error.message });
  }
};

/**
 * 🧩 Delete a user
 */
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.execute("DELETE FROM Users WHERE user_id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting user:", error);
    res
      .status(500)
      .json({ success: false, message: "Database delete failed", error: error.message });
  }
};

/**
 * 🧩 Get user metadata (count)
 */
export const getUsersMetadata = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT COUNT(*) AS total FROM Users");
    res.set("X-Total-Users", rows[0].total);
    res.status(200).json({ success: true, totalUsers: rows[0].total });
  } catch (error) {
    console.error("❌ Error fetching metadata:", error);
    res
      .status(500)
      .json({ success: false, message: "Metadata fetch failed", error: error.message });
  }
};

/**
 * 🧩 User login (verify password)
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    const [rows] = await db.execute("SELECT * FROM Users WHERE email = ?", [email]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      user_id: user.user_id,
      username: user.username,
    });
  } catch (error) {
    console.error("❌ Error during login:", error);
    res
      .status(500)
      .json({ success: false, message: "Internal Server Error", error: error.message });
  }
};
