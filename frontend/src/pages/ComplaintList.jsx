import { useEffect, useState } from "react";

function ComplaintList() {
  const [data, setData] = useState([]);

  // Fetch all complaints
  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/complaints");
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🗑 DELETE FUNCTION
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this complaint?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`https://smart-citizen-complaint-system.onrender.com/api/complaints/${id}`, {
        method: "DELETE"
      });

      const result = await res.json();
      console.log(result);

      alert("Complaint Deleted Successfully ✅");

      // refresh list after delete
      fetchData();

    } catch (err) {
      console.log(err);
      alert("Delete Failed ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📋 Complaint List</h2>

      {data.length === 0 ? (
        <p>No complaints found</p>
      ) : (
        data.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              margin: "10px 0",
              borderRadius: "8px",
              background: "#f9fafb"
            }}
          >
            <h3>{item.title}</h3>
            <p><strong>Description:</strong> {item.description}</p>
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Location:</strong> {item.location}</p>
            <p><strong>Status:</strong> {item.status}</p>

            {/* DELETE BUTTON */}
            <button
              onClick={() => handleDelete(item._id)}
              style={{
                marginTop: "10px",
                background: "red",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              🗑 Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ComplaintList;