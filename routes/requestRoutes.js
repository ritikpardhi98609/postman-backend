import express from "express";
import {
  getRequestsByCollection,
  getRequestById,
  createRequest,
  updateRequest,
  deleteRequest,
} from "../controllers/requestController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Requests
 *   description: CRUD for user saved requests
 */

router.get("/collection/:collection_id", getRequestsByCollection);
router.get("/:id", getRequestById);
router.post("/", createRequest);
router.put("/:id", updateRequest);
router.delete("/:id", deleteRequest);

export default router;
