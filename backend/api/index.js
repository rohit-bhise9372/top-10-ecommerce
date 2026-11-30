require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { initializeDatabase } = require("../db/db.connect");
const addressRoutes = require("../routes/address.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Address Routes
app.use("/addresses", addressRoutes);

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Top-10 E-commerce API is running successfully!",
  });
});

// Start Server
const startServer = async () => {
  try {
    await initializeDatabase();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed.");
    process.exit(1);
  }
};

startServer();

module.exports = app;
