
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { initializeDatabase } = require("../db/db.connect");
const addressRoutes = require("../routes/address.routes");
const orderRoutes = require("../routes/order.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB before handling API requests
app.use(async (req, res, next) => {
  try {
    await initializeDatabase();
    next();
  } catch (error) {
    console.error("Database connection failed:", error);
    res.status(500).json({
      message: "Database connection failed",
    });
  }
});

// Address Routes
app.use("/addresses", addressRoutes);

// Order Routes
app.use("/orders", orderRoutes);

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Top-10 E-commerce API is running successfully!",
  });
});

// Start server for local development
if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Export Express app for Vercel
module.exports = app;
