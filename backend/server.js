const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const employeeRoutes = require("./routes/employeeRoutes");
const aiRoutes = require("./routes/aiRoutes");

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* MongoDB Connection */
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((error) => {
  console.log(error);
});

/* Test Route */
app.get("/", (req, res) => {
  res.send("API Running Successfully");
});

/* Routes */
app.use("/api/employees", employeeRoutes);

app.use("/api/ai", aiRoutes);

/* Server */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});