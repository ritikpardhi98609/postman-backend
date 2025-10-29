import db from "../config/db.js";

/**
 * ✅ Get all executions for a user
 */
export const getUserHistory = async (req, res) => {
  try {
    const { user_id } = req.params;

    const [rows] = await db.execute(
      `SELECT execution_id, method, url, status_code, duration_ms, created_at
       FROM executions
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [user_id]
    );

    res.status(200).json({
      success: true,
      message: "User history fetched successfully",
      data: rows,
    });
  } catch (error) {
    console.error("Error fetching user history:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * ✅ Get single execution details by ID
 */
export const getExecutionById = async (req, res) => {
  try {
    const { execution_id } = req.params;

    const [rows] = await db.execute(
      "SELECT * FROM executions WHERE execution_id = ?",
      [execution_id]
    );

    if (rows.length === 0)
      return res.status(404).json({ success: false, message: "Execution not found" });

    res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Error fetching execution:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * ✅ Clear entire history for a user
 */
export const clearUserHistory = async (req, res) => {
  try {
    const { user_id } = req.params;
    await db.execute("DELETE FROM executions WHERE user_id = ?", [user_id]);

    res.status(200).json({ success: true, message: "User history cleared successfully" });
  } catch (error) {
    console.error("Error clearing history:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * ✅ Delete single execution
 */
export const deleteExecution = async (req, res) => {
  try {
    const { execution_id } = req.params;
    const [result] = await db.execute(
      "DELETE FROM executions WHERE execution_id = ?",
      [execution_id]
    );

    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: "Execution not found" });

    res.status(200).json({ success: true, message: "Execution deleted successfully" });
  } catch (error) {
    console.error("Error deleting execution:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
