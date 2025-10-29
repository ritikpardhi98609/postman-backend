// 📁 routes/environmentRoutes.js
// ---------------------------------------------------
// 🌍 Environment Routes - CRUD + HEAD + OPTIONS (ES6 Version)
// ---------------------------------------------------

import express from "express";
import {
  getAllEnvironments,
  createEnvironment,
  getEnvironmentById,
  updateEnvironment,
  updateEnvironmentPartial,
  deleteEnvironment,
  getEnvironmentsMetadata,
  getEnvironmentsOptions,
} from "../controllers/environmentController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Environments
 *   description: API endpoints for managing environments
 */

/**
 * @swagger
 * /api/environments:
 *   get:
 *     summary: Get all environments
 *     tags: [Environments]
 *     responses:
 *       200:
 *         description: List of all environments
 *   post:
 *     summary: Create a new environment
 *     tags: [Environments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Development
 *               description:
 *                 type: string
 *                 example: Environment for development APIs
 *     responses:
 *       201:
 *         description: Environment created successfully
 */

/**
 * @swagger
 * /api/environments/{id}:
 *   get:
 *     summary: Get environment by ID
 *     tags: [Environments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Environment details retrieved successfully
 *   put:
 *     summary: Update environment by ID
 *     tags: [Environments]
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
 *               name:
 *                 type: string
 *                 example: Production
 *               description:
 *                 type: string
 *                 example: Updated environment description
 *     responses:
 *       200:
 *         description: Environment updated successfully
 *   patch:
 *     summary: Partially update environment
 *     tags: [Environments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Environment partially updated
 *   delete:
 *     summary: Delete environment by ID
 *     tags: [Environments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Environment deleted successfully
 */

// ✅ CRUD Routes (with try/catch wrappers)
router.get("/", async (req, res, next) => {
  try {
    await getAllEnvironments(req, res);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    await createEnvironment(req, res);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    await getEnvironmentById(req, res);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    await updateEnvironment(req, res);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    await updateEnvironmentPartial(req, res);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    await deleteEnvironment(req, res);
  } catch (err) {
    next(err);
  }
});

// ✅ HEAD - Metadata (total environments)
router.head("/", async (req, res, next) => {
  try {
    await getEnvironmentsMetadata(req, res);
  } catch (err) {
    next(err);
  }
});

// ✅ OPTIONS - Supported methods
router.options("/", async (req, res, next) => {
  try {
    await getEnvironmentsOptions(req, res);
  } catch (err) {
    next(err);
  }
});

export default router;
