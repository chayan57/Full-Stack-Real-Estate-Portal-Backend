const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");


dotenv.config();

const app = express();

app.use(
  cors({
    origin: "*",
  })
);

app.use(express.json());

// Database
connectDB();

// Routes
app.use("/api/properties", require("./routes/propertyRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/inquiries", require("./routes/inquiryRoutes"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Real Estate API is running",
  });
});

module.exports = app;