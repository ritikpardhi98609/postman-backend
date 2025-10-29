import express from "express";
import {
  getAllCollections,
  getCollectionById,
  createCollection,
  updateCollection,
  deleteCollection,
} from "../controllers/collectionController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Collections
 *   description: API endpoints for managing user collections
 */

/**
 * @swagger
 * /api/collections:
 *   get:
 *     summary: Get all collections for a specific user
 *     tags: [Collections]
 *     parameters:
 *       - in: query
 *         name: user_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user ID whose collections are to be fetched
 *     responses:
 *       200:
 *         description: Successfully fetched all collections
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Collections fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       collection_id:
 *                         type: integer
 *                         example: 1
 *                       name:
 *                         type: string
 *                         example: User Management APIs
 *                       description:
 *                         type: string
 *                         example: APIs related to user management
 *                       created_at:
 *                         type: string
 *                         format: date-time
 *       400:
 *         description: Missing user_id in query
 *       500:
 *         description: Internal server error
 */
router.get("/", getAllCollections);

/**
 * @swagger
 * /api/collections/{id}:
 *   get:
 *     summary: Get a collection by its ID
 *     tags: [Collections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The collection ID
 *     responses:
 *       200:
 *         description: Successfully fetched a collection
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     collection_id:
 *                       type: integer
 *                       example: 1
 *                     name:
 *                       type: string
 *                       example: User Management APIs
 *                     description:
 *                       type: string
 *                       example: APIs related to user management
 *                     created_at:
 *                       type: string
 *                       format: date-time
 *       404:
 *         description: Collection not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id", getCollectionById);

/**
 * @swagger
 * /api/collections:
 *   post:
 *     summary: Create a new collection for a user
 *     tags: [Collections]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - name
 *             properties:
 *               user_id:
 *                 type: integer
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: Product Management APIs
 *               description:
 *                 type: string
 *                 example: All endpoints related to product module
 *     responses:
 *       201:
 *         description: Collection created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Collection created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     collection_id:
 *                       type: integer
 *                       example: 2
 *                     user_id:
 *                       type: integer
 *                       example: 1
 *                     name:
 *                       type: string
 *                       example: Product Management APIs
 *                     description:
 *                       type: string
 *                       example: All endpoints related to product module
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Internal server error
 */
router.post("/", createCollection);

/**
 * @swagger
 * /api/collections/{id}:
 *   put:
 *     summary: Update an existing collection
 *     tags: [Collections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The collection ID to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Updated User APIs
 *               description:
 *                 type: string
 *                 example: Updated collection for user management APIs
 *     responses:
 *       200:
 *         description: Collection updated successfully
 *       404:
 *         description: Collection not found
 *       500:
 *         description: Internal server error
 */
router.put("/:id", updateCollection);

/**
 * @swagger
 * /api/collections/{id}:
 *   delete:
 *     summary: Delete a collection by its ID
 *     tags: [Collections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The collection ID to delete
 *     responses:
 *       200:
 *         description: Collection deleted successfully
 *       404:
 *         description: Collection not found
 *       500:
 *         description: Internal server error
 */
router.delete("/:id", deleteCollection);

export default router;
