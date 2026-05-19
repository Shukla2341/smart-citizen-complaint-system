const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");

// Add Complaint
router.post("/", async (req, res) => {
  try {
    const complaint = new Complaint(req.body);
    await complaint.save();
    res.json({ msg: "Complaint stored successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get All Complaints
router.get("/", async (req, res) => {
  const data = await Complaint.find();
  res.json(data);
});

module.exports = router;