const express = require("express");
const PoultryRecord = require("../models/PoultryRecord");
const router = express.Router();

// ✅ Create a new poultry record
router.post("/", async (req, res) => {
  try {
    // Attempt to create and save the record directly from the request body.
    const record = new PoultryRecord(req.body);
    const saved = await record.save();
    
    // Success Response
    res.status(201).json({
        message: "Data recorded successfully.",
        recordId: saved._id,
        record: saved
    });
    
  } catch (error) {
    // 🛑 CRITICAL FIX: Distinguish between validation errors and server errors.
    console.error("Error saving poultry record:", error);
    
    // Check if the error is a Mongoose Validation Error (most common failure)
    if (error.name === 'ValidationError') {
        // Send a 400 Bad Request with specific error details
        const messages = Object.values(error.errors).map(val => val.message);
        return res.status(400).json({ 
            message: "Validation Failed: Check input data.",
            details: messages 
        });
    }

    // Send a generic 500 for true server/database failures
    res.status(500).json({ message: "Internal Server Error: Failed to save record", error: error.message });
  }
});

// ✅ Get all records for a user (optionally limit or filter by date)
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const records = await PoultryRecord.find({ user: userId }).sort({ date: -1 });
    res.json(records);
  } catch (err) {
    console.error("Error fetching records:", err);
    res.status(500).json({ message: "Failed to fetch records" });
  }
});

// ✅ Get a single record by its ID
router.get("/single/:id", async (req, res) => {
  try {
    const record = await PoultryRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json(record);
  } catch (err) {
    console.error("Error fetching record:", err);
    res.status(500).json({ message: "Failed to fetch record" });
  }
});

module.exports = router;
