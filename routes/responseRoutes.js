// 📁 routes/responseRoutes.js
// ---------------------------------------------------
// 📡 API Response Routes - CRUD + HEAD + OPTIONS (ES6 + try/catch)
// ---------------------------------------------------

import express from "express";
import {
  createResponse,
  getAllResponses,
  getResponseById,
  updateResponse,
  deleteResponse,
  getResponsesMetadata,
  getResponsesOptions,
} from "../controllers/responseController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Responses
 *   description: Manage API responses (CRUD, HEAD, OPTIONS)
 */

/**
 * @swagger
 * /api/responses:
 *   get:
 *     summary: Get all saved API responses
 *     tags: [Responses]
 *     responses:
 *       200:
 *         description: A list of API responses
 *   post:
 *     summary: Create a new response
 *     tags: [Responses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status_code:
 *                 type: integer
 *                 example: 200
 *               body:
 *                 type: string
 *                 example: '{ "message": "Success" }'
 *               headers:
 *                 type: string
 *                 example: "Content-Type: application/json"
 *               request_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Response created successfully
 */

/**
 * @swagger
 * /api/responses/{id}:
 *   get:
 *     summary: Get a specific response by ID
 *     tags: [Responses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Response details
 *   put:
 *     summary: Update a response by ID
 *     tags: [Responses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               body:
 *                 type: string
 *                 example: '{ "updated": true }'
 *     responses:
 *       200:
 *         description: Response updated
 *   delete:
 *     summary: Delete a response by ID
 *     tags: [Responses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Response deleted successfully
 */

// ✅ CREATE - POST
router.post("/", async (req, res) => {
  try {
    await createResponse(req, res);
  } catch (error) {
    console.error("🔥 Error creating response:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ✅ READ - GET all
router.get("/", async (req, res) => {
  try {
    await getAllResponses(req, res);
  } catch (error) {
    console.error("🔥 Error fetching responses:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ✅ READ - GET by ID
router.get("/:id", async (req, res) => {
  try {
    await getResponseById(req, res);
  } catch (error) {
    console.error("🔥 Error fetching response by ID:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ✅ UPDATE - PUT (full update)
router.put("/:id", async (req, res) => {
  try {
    await updateResponse(req, res);
  } catch (error) {
    console.error("🔥 Error updating response:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ✅ DELETE
router.delete("/:id", async (req, res) => {
  try {
    await deleteResponse(req, res);
  } catch (error) {
    console.error("🔥 Error deleting response:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ✅ HEAD - Only headers (e.g., total responses)
router.head("/", async (req, res) => {
  try {
    await getResponsesMetadata(req, res);
  } catch (error) {
    console.error("🔥 Error getting metadata:", error);
    res.status(500).end();
  }
});

// ✅ OPTIONS - Supported methods
router.options("/", async (req, res) => {
  try {
    await getResponsesOptions(req, res);
  } catch (error) {
    console.error("🔥 Error getting options:", error);
    res.status(500).end();
  }
});

export default router;
