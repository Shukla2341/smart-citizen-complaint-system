import { useState } from "react";
import "./form.css";

function ComplaintForm() {
  const [data, setData] = useState({
    name: "",
    email: "",
    title: "",
    description: "",
    category: "",
    location: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("https://smart-citizen-complaint-system.onrender.com/api/complaints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    alert("Complaint Submitted ✅");

    setData({
      name: "",
      email: "",
      title: "",
      description: "",
      category: "",
      location: ""
    });
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>📝 Register Complaint</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={data.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={data.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="title"
            placeholder="Complaint Title"
            value={data.title}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category (Water, Electricity...)"
            value={data.category}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={data.location}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Describe your complaint..."
            value={data.description}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Submit Complaint</button>

        </form>
      </div>
    </div>
  );
}

export default ComplaintForm;