import { useState } from "react";
import axios from "axios";

function AddEmployee() {

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
    skills: "",
    performanceScore: "",
    experience: ""
  });

  const handleChange = (e) => {

    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "https://ese2.onrender.com/api/employees",
        {
          name: employee.name,
          email: employee.email,
          department: employee.department,
          skills: employee.skills.split(","),
          performanceScore: Number(employee.performanceScore),
          experience: Number(employee.experience)
        }
      );

      console.log(response.data);

      alert("Employee Added Successfully");

      setEmployee({
        name: "",
        email: "",
        department: "",
        skills: "",
        performanceScore: "",
        experience: ""
      });

    } catch (error) {

      console.log(error);

      alert("Failed to add employee");
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg">

        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Employee Registration
        </h2>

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
            type="email"
            name="email"
            placeholder="Email"
            value={employee.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={employee.department}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />

          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            value={employee.skills}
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

          <input
            type="number"
            name="experience"
            placeholder="Years of Experience"
            value={employee.experience}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Add Employee
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddEmployee;