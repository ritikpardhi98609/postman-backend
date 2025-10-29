// 📁 controllers/workspaceController.js
// ---------------------------------------------------
// 🗂️ Workspace Controller - Handles all workspace operations (ESM + try/catch)
// ---------------------------------------------------

import db from "../config/db.js";

// 📍 GET - Fetch all workspaces
export const getAllWorkspaces = async (req, res) => {
  try {
    const query = "SELECT * FROM Workspaces";
    const [results] = await db.promise().query(query);
    res.status(200).json(results);
  } catch (error) {
    console.error("❌ Error fetching workspaces:", error);
    res.status(500).json({ error: "Database query failed" });
  }
};

// 📍 POST - Create a new workspace
export const createWorkspace = async (req, res) => {
  try {
    const { workspace_name, owner_id } = req.body;

    if (!workspace_name || !owner_id) {
      return res
        .status(400)
        .json({ error: "workspace_name and owner_id are required" });
    }

    const query =
      "INSERT INTO Workspaces (workspace_name, owner_id) VALUES (?, ?)";
    const [result] = await db.promise().query(query, [workspace_name, owner_id]);

    res.status(201).json({
      message: "✅ Workspace created successfully",
      workspace_id: result.insertId,
    });
  } catch (error) {
    console.error("❌ Error creating workspace:", error);
    res.status(500).json({ error: "Database insert failed" });
  }
};

// 📍 GET - Fetch a workspace by ID
export const getWorkspaceById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = "SELECT * FROM Workspaces WHERE workspace_id = ?";
    const [results] = await db.promise().query(query, [id]);

    if (results.length === 0) {
      return res.status(404).json({ message: "❌ Workspace not found" });
    }

    res.status(200).json(results[0]);
  } catch (error) {
    console.error("❌ Error fetching workspace:", error);
    res.status(500).json({ error: "Database query failed" });
  }
};

// 📍 PUT - Full update workspace (replace all fields)
export const updateWorkspace = async (req, res) => {
  try {
    const { id } = req.params;
    const { workspace_name, owner_id } = req.body;

    if (!workspace_name || !owner_id) {
      return res
        .status(400)
        .json({ error: "workspace_name and owner_id are required" });
    }

    const query =
      "UPDATE Workspaces SET workspace_name = ?, owner_id = ? WHERE workspace_id = ?";
    const [result] = await db
      .promise()
      .query(query, [workspace_name, owner_id, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "❌ Workspace not found" });
    }

    res.json({ message: "✅ Workspace updated successfully" });
  } catch (error) {
    console.error("❌ Error updating workspace:", error);
    res.status(500).json({ error: "Database update failed" });
  }
};

// 📍 PATCH - Partial update workspace (only specified fields)
export const updateWorkspacePartial = async (req, res) => {
  try {
    const { id } = req.params;
    const fields = req.body;

    if (Object.keys(fields).length === 0) {
      return res
        .status(400)
        .json({ error: "At least one field is required to update" });
    }

    // Build dynamic query
    const setClause = Object.keys(fields)
      .map((key) => `${key} = ?`)
      .join(", ");
    const values = Object.values(fields);

    const query = `UPDATE Workspaces SET ${setClause} WHERE workspace_id = ?`;
    const [result] = await db.promise().query(query, [...values, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "❌ Workspace not found" });
    }

    res.json({ message: "✅ Workspace partially updated successfully" });
  } catch (error) {
    console.error("❌ Error partially updating workspace:", error);
    res.status(500).json({ error: "Database partial update failed" });
  }
};

// 📍 DELETE - Remove a workspace by ID
export const deleteWorkspace = async (req, res) => {
  try {
    const { id } = req.params;
    const query = "DELETE FROM Workspaces WHERE workspace_id = ?";
    const [result] = await db.promise().query(query, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "❌ Workspace not found" });
    }

    res.json({ message: "✅ Workspace deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting workspace:", error);
    res.status(500).json({ error: "Database delete failed" });
  }
};

// 📍 HEAD - Return metadata (total number of workspaces)
export const getWorkspacesMetadata = async (req, res) => {
  try {
    const query = "SELECT COUNT(*) AS total FROM Workspaces";
    const [results] = await db.promise().query(query);

    res.set("X-Total-Workspaces", results[0].total);
    res.status(200).end();
  } catch (error) {
    console.error("❌ Error fetching workspace metadata:", error);
    res.status(500).end();
  }
};
