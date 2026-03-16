require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth");
const bookRoutes = require("./routes/books");
const requestRoutes = require("./routes/requests");
const userRoutes = require("./routes/users");
const messageRoutes = require("./routes/messages");

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "book-exchange" });
});

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || "";

if (!MONGO_URI) {
  console.error("Missing MONGO_URI in .env");
  process.exit(1);
}

function logMongoConnectionHints(uri, err) {
  const isSrvUri = uri.startsWith("mongodb+srv://");
  const hasDbName = /mongodb(?:\+srv)?:\/\/[^/]+\/[^?]+/.test(uri);

  console.error("MongoDB startup checks:");
  console.error(
    `- URI format: ${isSrvUri ? "mongodb+srv" : "mongodb"} (${isSrvUri ? "recommended for Atlas" : "direct host list"})`
  );
  console.error(`- Database name in URI: ${hasDbName ? "present" : "missing"}`);

  if (err?.name === "MongooseServerSelectionError") {
    console.error("- Atlas network access must allow your current public IP.");
    console.error("- Atlas database user credentials must match the connection string.");
    if (!isSrvUri) {
      console.error("- Atlas usually works best with the mongodb+srv URI from Atlas Connect.");
    }
  }
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on :${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error", err);
    logMongoConnectionHints(MONGO_URI, err);
    process.exit(1);
  });
