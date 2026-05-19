const Complaint = require("../models/Complaint");

// Add Complaint
exports.addComplaint = async (req, res) => {
  try {
    const complaint = new Complaint(req.body);
    await complaint.save();
    res.json({ msg: "Complaint stored successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get All
exports.getComplaints = async (req, res) => {
  const data = await Complaint.find();
  res.json(data);
};

// Update Status
exports.updateStatus = async (req, res) => {
  const updated = await Complaint.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(updated);
};

// Search by Location
exports.searchByLocation = async (req, res) => {
  const data = await Complaint.find({
    location: req.query.location
  });
  res.json(data);
};