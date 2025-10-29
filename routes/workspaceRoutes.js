// 📁 routes/workspaceRoutes.js
// ---------------------------------------------------
// 🗂️ Workspace Routes - Handles all workspace APIs (ESM + try/catch)
// ---------------------------------------------------

import express from "express";
import {
  getAllWorkspaces,
  createWorkspace,
  getWorkspaceById,
  updateWorkspace,
  updateWorkspacePartial,
  deleteWorkspace,
  getWorkspacesMetadata
} from "../controllers/workspaceController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Workspaces
 *   description: API endpoints for managing workspaces
 */

// 📍 GET - All workspaces
router.get("/", async (req, res) => {
  try {
    await getAllWorkspaces(req, res);
  } catch (error) {
    console.error("❌ Error in GET /workspaces:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 📍 POST - Create a workspace
router.post("/", async (req, res) => {
  try {
    await createWorkspace(req, res);
  } catch (error) {
    console.error("❌ Error in POST /workspaces:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 📍 GET - One workspace by ID
router.get("/:id", async (req, res) => {
  try {
    await getWorkspaceById(req, res);
  } catch (error) {
    console.error("❌ Error in GET /workspaces/:id:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 📍 PUT - Update a workspace (full update)
router.put("/:id", async (req, res) => {
  try {
    await updateWorkspace(req, res);
  } catch (error) {
    console.error("❌ Error in PUT /workspaces/:id:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 📍 PATCH - Partial update of a workspace
router.patch("/:id", async (req, res) => {
  try {
    await updateWorkspacePartial(req, res);
  } catch (error) {
    console.error("❌ Error in PATCH /workspaces/:id:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 📍 DELETE - Delete workspace by ID
router.delete("/:id", async (req, res) => {
  try {
    await deleteWorkspace(req, res);
  } catch (error) {
    console.error("❌ Error in DELETE /workspaces/:id:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 📍 HEAD - Return metadata (e.g., total workspaces)
router.head("/", async (req, res) => {
  try {
    await getWorkspacesMetadata(req, res);
  } catch (error) {
    console.error("❌ Error in HEAD /workspaces:", error);
    res.status(500).end();
  }
});

// 📍 OPTIONS - Return supported methods
router.options("/", (req, res) => {
  try {
    res.set("Allow", "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS");
    res.status(200).end();
  } catch (error) {
    console.error("❌ Error in OPTIONS /workspaces:", error);
    res.status(500).end();
  }
});

// 📤 Export Router (ESM)
export default router;
