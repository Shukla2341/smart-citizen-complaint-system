const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // load env

const app = express();

app.use(cors());
app.use(express.json());

// ✅ MongoDB Atlas Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected ✅"))
  .catch(err => {
    console.log("MongoDB Connection Failed ❌");
    console.log(err.message);
  });

// Routes
app.use("/api/complaints", require("./routes/complaintRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.use("/api/ai", require("./routes/aiRoutes"));