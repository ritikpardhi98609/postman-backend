import db from "../config/db.js";

/**
 * ✅ Get all requests under a collection
 */
export const getRequestsByCollection = async (req, res) => {
  try {
    const { collection_id } = req.params;

    const [rows] = await db.execute(
      "SELECT * FROM requests WHERE collection_id = ? ORDER BY created_at DESC",
      [collection_id]
    );

    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      data: rows,
    });
  } catch (error) {
    console.error("Error fetching requests:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * ✅ Get request by ID
 */
export const getRequestById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute("SELECT * FROM requests WHERE request_id = ?", [id]);

    if (rows.length === 0)
      return res.status(404).json({ success: false, message: "Request not found" });

    res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Error fetching request:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * ✅ Create a new request
 */
export const createRequest = async (req, res) => {
  try {
    const { collection_id, user_id, name, method, url, headers, params, body } = req.body;

    if (!user_id || !name || !method || !url) {
      return res.status(400).json({
        success: false,
        message: "user_id, name, method, and url are required",
      });
    }

    const [result] = await db.execute(
      `INSERT INTO requests (collection_id, user_id, name, method, url, headers, params, body)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        collection_id || null,
        user_id,
        name,
        method,
        url,
        JSON.stringify(headers || {}),
        JSON.stringify(params || {}),
        body || null,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Request created successfully",
      data: { request_id: result.insertId, name, url },
    });
  } catch (error) {
    console.error("Error creating request:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * ✅ Update an existing request
 */
export const updateRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, method, url, headers, params, body } = req.body;

    await db.execute(
      `UPDATE requests 
       SET name = ?, method = ?, url = ?, headers = ?, params = ?, body = ? 
       WHERE request_id = ?`,
      [
        name,
        method,
        url,
        JSON.stringify(headers || {}),
        JSON.stringify(params || {}),
        body || null,
        id,
      ]
    );

    res.status(200).json({ success: true, message: "Request updated successfully" });
  } catch (error) {
    console.error("Error updating request:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * ✅ Delete request
 */
export const deleteRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.execute("DELETE FROM requests WHERE request_id = ?", [id]);

    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: "Request not found" });

    res.status(200).json({ success: true, message: "Request deleted successfully" });
  } catch (error) {
    console.error("Error deleting request:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
