import express from "express";
import {
  getAllUsers,
  createUser,
  getUserById,
  updateUser,
  updateUserPartial,
  deleteUser,
  getUsersMetadata,
  loginUser,
} from "../controllers/userController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: API endpoints for managing users
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Retrieve all users
 *     description: Returns a list of all registered users from the database.
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Successfully retrieved the list of users.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   user_id:
 *                     type: integer
 *                     example: 1
 *                   username:
 *                     type: string
 *                     example: modi bhau
 *                   email:
 *                     type: string
 *                     example: iammodi@example.com
 *                   created_at:
 *                     type: string
 *                     format: date-time
 */
router.get("/", getAllUsers);

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a new user
 *     description: Creates a new user and stores the hashed password in the database.
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: modi bhau
 *               email:
 *                 type: string
 *                 example: iammodi@example.com
 *               password:
 *                 type: string
 *                 example: iammodi
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Server error
 */
router.post("/", createUser);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Retrieve a user by ID
 *     description: Fetches details of a specific user based on their user ID.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique user ID
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: User retrieved successfully
 *       404:
 *         description: User not found
 */
router.get("/:id", getUserById);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update a user's information
 *     description: Updates all fields of an existing user, including re-hashing the password.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique user ID
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: modi bhau updated
 *               email:
 *                 type: string
 *                 example: updated@example.com
 *               password:
 *                 type: string
 *                 example: newpassword
 *     responses:
 *       200:
 *         description: User updated successfully
 *       404:
 *         description: User not found
 */
router.put("/:id", updateUser);

/**
 * @swagger
 * /api/users/{id}:
 *   patch:
 *     summary: Partially update user information
 *     description: Allows partial updates to user fields, such as username or email. If password is provided, it will be hashed before updating.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique user ID
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               email: newemail@example.com
 *     responses:
 *       200:
 *         description: User partially updated successfully
 *       404:
 *         description: User not found
 */
router.patch("/:id", updateUserPartial);

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete a user
 *     description: Removes a user record from the database by user ID.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique user ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       404:
 *         description: User not found
 */
router.delete("/:id", deleteUser);

/**
 * @swagger
 * /api/users:
 *   head:
 *     summary: Retrieve metadata about users
 *     description: Returns the total number of users in the response headers.
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Metadata retrieved successfully
 */
router.head("/", getUsersMetadata);

/**
 * @swagger
 * /api/users:
 *   options:
 *     summary: Retrieve allowed HTTP methods
 *     description: Returns the allowed HTTP methods for the /api/users route.
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of allowed HTTP methods returned
 */
router.options("/", (req, res) => {
  try {
    res.set("Allow", "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS");
    res.status(200).end();
  } catch (error) {
    console.error("Error handling OPTIONS:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

/**
 * @swagger
 * /api/users/login:
 *   post:
 *     summary: Authenticate a user
 *     description: Verifies the user's credentials and returns a success message if valid.
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: iammodi@example.com
 *               password:
 *                 type: string
 *                 example: iammodi
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 *       404:
 *         description: User not found
 */
router.post("/login", loginUser);

export default router;
