const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const app = express();

// Global middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Nexus ERP Backend is running",
  });
});

module.exports = app;
