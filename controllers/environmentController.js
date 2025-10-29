// 📁 controllers/environmentController.js
// ---------------------------------------------------
// 🌍 Environment Controller - Handles CRUD logic (ES6 + async + try/catch)
// ---------------------------------------------------

import db from "../config/db.js";

// 📍 GET - All environments
export const getAllEnvironments = async (req, res) => {
  try {
    db.query("SELECT * FROM Environments", (err, results) => {
      if (err) return res.status(500).json({ error: "❌ Database query failed" });
      res.status(200).json(results);
    });
  } catch (error) {
    res.status(500).json({ error: "🔥 Internal server error", details: error.message });
  }
};

// 📍 POST - Create a new environment
export const createEnvironment = async (req, res) => {
  try {
    const { name, workspace_id, created_by } = req.body;

    if (!name || !workspace_id || !created_by) {
      return res.status(400).json({ error: "⚠️ name, workspace_id, and created_by are required" });
    }

    db.query(
      "INSERT INTO Environments (name, workspace_id, created_by) VALUES (?, ?, ?)",
      [name, workspace_id, created_by],
      (err, result) => {
        if (err) return res.status(500).json({ error: "❌ Failed to insert environment" });
        res.status(201).json({
          message: "✅ Environment created successfully",
          environment_id: result.insertId,
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: "🔥 Internal server error", details: error.message });
  }
};

// 📍 GET - Single environment by ID
export const getEnvironmentById = async (req, res) => {
  try {
    const { id } = req.params;

    db.query("SELECT * FROM Environments WHERE env_id = ?", [id], (err, results) => {
      if (err) return res.status(500).json({ error: "❌ Database query failed" });
      if (results.length === 0) return res.status(404).json({ message: "❌ Environment not found" });
      res.status(200).json(results[0]);
    });
  } catch (error) {
    res.status(500).json({ error: "🔥 Internal server error", details: error.message });
  }
};

// 📍 PUT - Full update
export const updateEnvironment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, workspace_id, created_by } = req.body;

    if (!name) {
      return res.status(400).json({ error: "⚠️ 'name' is required for full update" });
    }

    db.query(
      "UPDATE Environments SET name = ?, workspace_id = ?, created_by = ? WHERE env_id = ?",
      [name, workspace_id || null, created_by || null, id],
      (err, result) => {
        if (err) return res.status(500).json({ error: "❌ Failed to update environment" });
        if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Environment not found" });
        res.status(200).json({ message: "✅ Environment updated successfully" });
      }
    );
  } catch (error) {
    res.status(500).json({ error: "🔥 Internal server error", details: error.message });
  }
};

// 📍 PATCH - Partial update
export const updateEnvironmentPartial = async (req, res) => {
  try {
    const { id } = req.params;
    const fields = req.body;

    if (Object.keys(fields).length === 0) {
      return res.status(400).json({ error: "⚠️ No fields provided for partial update" });
    }

    const setClause = Object.keys(fields)
      .map((key) => `${key} = ?`)
      .join(", ");
    const values = Object.values(fields);

    db.query(
      `UPDATE Environments SET ${setClause} WHERE env_id = ?`,
      [...values, id],
      (err, result) => {
        if (err) return res.status(500).json({ error: "❌ Partial update failed" });
        if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Environment not found" });
        res.status(200).json({ message: "✅ Environment partially updated" });
      }
    );
  } catch (error) {
    res.status(500).json({ error: "🔥 Internal server error", details: error.message });
  }
};

// 📍 DELETE - Delete environment
export const deleteEnvironment = async (req, res) => {
  try {
    const { id } = req.params;

    db.query("DELETE FROM Environments WHERE env_id = ?", [id], (err, result) => {
      if (err) return res.status(500).json({ error: "❌ Failed to delete environment" });
      if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Environment not found" });
      res.status(200).json({ message: "✅ Environment deleted successfully" });
    });
  } catch (error) {
    res.status(500).json({ error: "🔥 Internal server error", details: error.message });
  }
};

// 📍 HEAD - Metadata (total environments)
export const getEnvironmentsMetadata = async (req, res) => {
  try {
    db.query("SELECT COUNT(*) AS total FROM Environments", (err, results) => {
      if (err) return res.status(500).end();
      res.set("X-Total-Environments", results[0].total);
      res.status(200).end();
    });
  } catch (error) {
    res.status(500).json({ error: "🔥 Internal server error", details: error.message });
  }
};

// 📍 OPTIONS - Supported methods for /environments
export const getEnvironmentsOptions = async (req, res) => {
  try {
    res.set("Allow", "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS");
    res.status(200).end();
  } catch (error) {
    res.status(500).json({ error: "🔥 Internal server error", details: error.message });
  }
};
