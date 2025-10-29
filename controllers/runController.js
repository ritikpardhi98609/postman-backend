import axios from "axios";
import db from "../config/db.js";

/**
 * ✅ Executes an API request dynamically
 * If request_type_id not provided, it’s automatically fetched from request_types table using the method.
 */
export const runApiRequest = async (req, res) => {
  const startTime = Date.now();

  try {
    let { user_id, request_id, collection_id, method, url, headers, body } = req.body;

    // Validate required fields
    if (!user_id || !method || !url) {
      return res.status(400).json({
        success: false,
        message: "user_id, method, and url are required",
      });
    }

    method = method.toUpperCase();

    // ✅ STEP 1: Determine request_type_id from request_types table
    let request_type_id = null;
    const [typeRows] = await db.execute("SELECT id FROM request_types WHERE request_name = ?", [method]);

    if (typeRows.length > 0) {
      request_type_id = typeRows[0].id;
    } else {
      // Optional fallback if a new HTTP verb appears (e.g., OPTIONS)
      const [insertType] = await db.execute("INSERT INTO request_types (request_name) VALUES (?)", [method]);
      request_type_id = insertType.insertId;
    }

    // ✅ STEP 2: Execute API using Axios
    const response = await axios({
      method,
      url,
      headers: headers || {},
      data: body || {},
      validateStatus: () => true, // Don't throw for 4xx/5xx
    });

    const duration_ms = Date.now() - startTime;

    // ✅ STEP 3: Insert execution record into executions table
    const [result] = await db.execute(
      `INSERT INTO executions 
        (user_id, request_id, collection_id, request_type_id, method, url, req_headers, req_body, 
         status_code, res_headers, res_body, duration_ms)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        request_id || null,        // FK → requests table (if applicable)
        collection_id || null,     // FK → collections table
        request_type_id,           // FK → request_types.id
        method,
        url,
        JSON.stringify(headers || {}),
        body ? JSON.stringify(body, null, 2) : null,
        response.status,
        JSON.stringify(response.headers),
        JSON.stringify(response.data, null, 2),
        duration_ms,
      ]
    );

    // ✅ STEP 4: Respond to client
    res.status(200).json({
      success: true,
      message: "API executed successfully",
      data: {
        execution_id: result.insertId,
        request_type_id,
        status_code: response.status,
        duration_ms,
        response_headers: response.headers,
        response_body: response.data,
      },
    });
  } catch (error) {
    console.error("❌ API Execution Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to execute API request",
      error: error.message,
    });
  }
};
