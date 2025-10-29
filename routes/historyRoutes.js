import express from "express";
import {
  getUserHistory,
  getExecutionById,
  clearUserHistory,
  deleteExecution,
} from "../controllers/historyController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: History
 *   description: Manage user's execution history
 */

router.get("/:user_id", getUserHistory);
router.get("/details/:execution_id", getExecutionById);
router.delete("/clear/:user_id", clearUserHistory);
router.delete("/:execution_id", deleteExecution);

export default router;
