import { useState } from "react";
import axios from "axios";

function AIRecommendation() {

  const [employee, setEmployee] = useState({
    name: "",
    performanceScore: ""
  });

  const [result, setResult] = useState("");

  const handleChange = (e) => {

    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "https://ese2.onrender.com/api/ai/recommend",
        {
          name: employee.name,
          performanceScore:
            Number(employee.performanceScore)
        }
      );

      setResult(res.data.recommendation);

    } catch (error) {

      console.log(error);

      alert("Recommendation Failed");
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          AI Recommendation
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Employee Name"
            value={employee.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />

          <input
            type="number"
            name="performanceScore"
            placeholder="Performance Score"
            value={employee.performanceScore}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg"
          >
            Generate Recommendation
          </button>

        </form>

        {result && (

          <div className="mt-6 bg-gray-100 p-4 rounded-lg">

            <h2 className="text-xl font-bold text-green-600 mb-2">
              Recommendation
            </h2>

            <p>{result}</p>

          </div>
        )}

      </div>

    </div>
  );
}

export default AIRecommendation;