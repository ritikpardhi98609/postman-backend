// 📁 routes/responseRoutes.js
// ---------------------------------------------------
// 📡 Response Routes - CRUD + PATCH + HEAD + OPTIONS
// ---------------------------------------------------

const express = require("express");
const router = express.Router();
const responseController = require("../controllers/responseController");

/**
 * @swagger
 * tags:
 *   name: Responses
 *   description: Manage API responses (CRUD, PATCH, HEAD, OPTIONS)
 */

// 📍 POST - Create a new response
router.post("/", responseController.createResponse);

// 📍 GET - Get all responses
router.get("/", responseController.getAllResponses);

// 📍 GET - Get a response by ID
router.get("/:id", responseController.getResponseById);

// 📍 PUT - Update a response by ID
router.put("/:id", responseController.updateResponse);

// 📍 PATCH - Partial update of a response
router.patch("/:id", responseController.updateResponsePartial);

// 📍 DELETE - Delete a response by ID
router.delete("/:id", responseController.deleteResponse);

// 📍 HEAD - Metadata (e.g., total responses)
router.head("/", responseController.getResponsesMetadata);

// 📍 OPTIONS - Return supported HTTP methods
router.options("/", responseController.getResponsesOptions);

// ✅ Export router (Important!)
module.exports = router;
