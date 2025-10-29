import db  from "../config/db.js";

// ✅ Get all collections
export const getAllCollections = async (req, res) => {
  try {
    const { user_id } = req.query; 
    if (!user_id) {
      return res.status(400).json({ success: false, message: "user_id is required" });
    }

    const [rows] = await db.execute(
      "SELECT collection_id, name, description, created_at FROM collections WHERE user_id = ? ORDER BY created_at DESC",
      [user_id]
    );

    res.status(200).json({
      success: true,
      message: "Collections fetched successfully",
      data: rows,
    });
  } catch (error) {
    console.error("Error fetching collections:", error);
    res.status(500).json({ success: false, message: "Failed to fetch collections", error: error.message });
  }
};

// ✅ Get single collection by ID
export const getCollectionById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.execute(
      "SELECT * FROM collections WHERE collection_id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "Collection not found" });
    }

    res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Error fetching collection:", error);
    res.status(500).json({ success: false, message: "Failed to fetch collection", error: error.message });
  }
};

// ✅ Create a new collection
export const createCollection = async (req, res) => {
  try {
    const { user_id, name, description } = req.body;

    if (!user_id || !name) {
      return res.status(400).json({
        success: false,
        message: "user_id and name are required",
      });
    }

    const [result] = await db.execute(
      "INSERT INTO collections (user_id, name, description) VALUES (?, ?, ?)",
      [user_id, name, description || null]
    );

    res.status(201).json({
      success: true,
      message: "Collection created successfully",
      data: { collection_id: result.insertId, user_id, name, description },
    });
  } catch (error) {
    console.error("Error creating collection:", error);
    res.status(500).json({ success: false, message: "Failed to create collection", error: error.message });
  }
};

// ✅ Update collection
export const updateCollection = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const [existing] = await db.execute(
      "SELECT * FROM collections WHERE collection_id = ?",
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: "Collection not found" });
    }

    await db.execute(
      "UPDATE collections SET name = ?, description = ? WHERE collection_id = ?",
      [name || existing[0].name, description || existing[0].description, id]
    );

    res.status(200).json({ success: true, message: "Collection updated successfully" });
  } catch (error) {
    console.error("Error updating collection:", error);
    res.status(500).json({ success: false, message: "Failed to update collection", error: error.message });
  }
};

// ✅ Delete collection
export const deleteCollection = async (req, res) => {
  try {
    const { id } = req.params;

    const [existing] = await db.execute(
      "SELECT * FROM collections WHERE collection_id = ?",
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: "Collection not found" });
    }

    await db.execute("DELETE FROM collections WHERE collection_id = ?", [id]);

    res.status(200).json({ success: true, message: "Collection deleted successfully" });
  } catch (error) {
    console.error("Error deleting collection:", error);
    res.status(500).json({ success: false, message: "Failed to delete collection", error: error.message });
  }
};
