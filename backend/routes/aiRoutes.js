const express = require("express");
const router = express.Router();
const axios = require("axios");

router.post("/analyze", async (req, res) => {
  const { description, category } = req.body;

  if (!description) {
    return res.status(400).json({ error: "Description required" });
  }

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "mistralai/mistral-7b-instruct",
        messages: [
          {
            role: "user",
            content: `
Return ONLY JSON:
{
  "priority": "Low | Medium | High",
  "department": "",
  "summary": "",
  "response": ""
}

Complaint: ${description}
Category: ${category}
            `
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5173",
          "X-Title": "Complaint System"
        }
      }
    );

    console.log("OPENROUTER RAW RESPONSE:", response.data);

    const text = response.data?.choices?.[0]?.message?.content;

    if (!text) {
      return res.status(500).json({
        error: "No AI response",
        raw: response.data
      });
    }

    let result;

    try {
      result = JSON.parse(text);
    } catch (e) {
      return res.json({
        raw: text,
        note: "AI returned non-JSON format"
      });
    }

    res.json(result);

  } catch (err) {
    console.log("🔥 FULL ERROR:", err.response?.data || err.message);

    res.status(500).json({
      error: "AI failed",
      details: err.response?.data || err.message
    });
  }
});

module.exports = router;