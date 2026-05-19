import axios from "axios";
import { useState } from "react";

function AIRecommendation() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [result, setResult] = useState(null);

  const analyze = async () => {
    try {
      const res = await axios.post("https://smart-citizen-complaint-system.onrender.com/api/ai/analyze", {
        description: text,
        category: category
      });

      setResult(res.data);
    } catch (err) {
      console.log(err);
      alert("AI failed ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>AI Complaint Analyzer 🤖</h2>

      {/* Category input */}
      <input
        type="text"
        placeholder="Category (Water, Electricity, etc)"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <br /><br />

      {/* Complaint text */}
      <textarea
        placeholder="Enter complaint..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="5"
        cols="40"
      />

      <br /><br />

      <button onClick={analyze}>Analyze</button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>AI Result:</h3>
          <p>Priority: {result.priority}</p>
          <p>Department: {result.department}</p>
          <p>Summary: {result.summary}</p>
          <p>Response: {result.response}</p>
        </div>
      )}
    </div>
  );
}

export default AIRecommendation;