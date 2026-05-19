import axios from "axios";
import { useState } from "react";

function AIRecommendation() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const analyze = async () => {
    const res = await axios.post("/api/ai/analyze", {
      description: text
    });
    setResult(res.data);
  };

  return (
    <div>
      <textarea onChange={e => setText(e.target.value)} />

      <button onClick={analyze}>Analyze</button>

      {result && (
        <div>
          <p>Priority: {result.priority}</p>
          <p>Department: {result.department}</p>
          <p>Summary: {result.summary}</p>
        </div>
      )}
    </div>
  );
}

export default AIRecommendation;