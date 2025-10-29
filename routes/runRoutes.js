import express from "express";
import { runApiRequest } from "../controllers/runController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Run
 *   description: Execute API requests dynamically
 */

/**
 * @swagger
 * /api/run:
 *   post:
 *     summary: Execute an API request dynamically (like Postman Send button)
 *     tags: [Run]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - method
 *               - url
 *             properties:
 *               user_id:
 *                 type: integer
 *               request_id:
 *                 type: integer
 *               collection_id:
 *                 type: integer
 *               method:
 *                 type: string
 *                 enum: [GET, POST, PUT, PATCH, DELETE]
 *               url:
 *                 type: string
 *               headers:
 *                 type: object
 *                 example: { "Content-Type": "application/json" }
 *               body:
 *                 type: object
 *                 example: { "name": "ritik" }
 */
router.post("/", runApiRequest);

export default router;
