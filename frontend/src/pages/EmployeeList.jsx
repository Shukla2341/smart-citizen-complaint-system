import { useEffect, useState } from "react";
import axios from "axios";

function EmployeeList() {

  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {

    const res = await axios.get(
      "https://ese2.onrender.com/api/ai/recommend"
    );

    setEmployees(res.data);
  };

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center mb-10 text-blue-700">
        Employee List
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {employees.map((emp) => (

          <div
            key={emp._id}
            className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition"
          >

            <h2 className="text-2xl font-bold text-blue-600">
              {emp.name}
            </h2>

            <p className="mt-2">
              <span className="font-semibold">
                Department:
              </span>
              {" "}
              {emp.department}
            </p>

            <p>
              <span className="font-semibold">
                Email:
              </span>
              {" "}
              {emp.email}
            </p>

            <p>
              <span className="font-semibold">
                Skills:
              </span>
              {" "}
              {emp.skills.join(", ")}
            </p>

            <p>
              <span className="font-semibold">
                Score:
              </span>
              {" "}
              {emp.performanceScore}
            </p>

            <p>
              <span className="font-semibold">
                Experience:
              </span>
              {" "}
              {emp.experience} years
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default EmployeeList;