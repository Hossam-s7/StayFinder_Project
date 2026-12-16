// Connection settings + one function that connects to MongoDB.
// Used by both server.js and seed.js.

const path = require("path");
const mongoose = require("mongoose");

// the path is written in full so .env is found from any folder
require("dotenv").config({ path: path.join(__dirname, "..", ".env"), quiet: true });

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/stayfinder";

async function connectDB() {
  // stop waiting after 5 seconds if MongoDB is not running
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  console.log("MongoDB connected: " + mongoose.connection.name);
}

module.exports = { PORT, connectDB };
