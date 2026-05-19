const express = require("express");
const router = express.Router();

// 🤖 AI ANALYZER
router.post("/analyze", async (req, res) => {
  const { description, category } = req.body;

  let priority = "Low";
  let department = "General";
  let response = "Your complaint has been received.";

  // 🔥 SIMPLE AI LOGIC (FOR EXAM)
  if (description.toLowerCase().includes("leak") || category === "Water") {
    priority = "High";
    department = "Water Department";
    response = "Urgent issue detected. Water department has been notified.";
  }

  else if (description.toLowerCase().includes("electric")) {
    priority = "High";
    department = "Electricity Department";
    response = "Electric issue detected. Team will respond quickly.";
  }

  else if (category === "Garbage") {
    priority = "Medium";
    department = "Sanitation Department";
    response = "Garbage issue will be resolved soon.";
  }

  // ✨ summary
  const summary = description.slice(0, 50) + "...";

  res.json({
    priority,
    department,
    response,
    summary
  });
});

module.exports = router;