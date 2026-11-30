const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
require("dotenv").config();

const mongoUri = process.env.MONGODB;

const initializeDatabase = async () => {
  try {
    if (!mongoUri) {
      throw new Error("MONGODB environment variable is missing.");
    }

  await mongoose.connect(mongoUri, {
  dbName: "top10DB",
});

    console.log("Connected to Database");
  } catch (error) {
    console.error("Error connecting to Database:", error.message);
    throw error;
  }
};

module.exports = { initializeDatabase };