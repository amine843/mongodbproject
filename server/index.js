const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const postRoutes = require("./routes/posts");

const app = express();

app.use(cors());
app.use(express.json());

// ❗ ضع هنا الـ connection string من MongoDB Atlas أو محلي
const MONGO_URI = 'mongodb+srv://lovelypert61_db_user:Tt89898642@cluster0.3mqnilf.mongodb.net/';

// مثال محلي لو تستخدم MongoDB local:
// const MONGO_URI = "mongodb://127.0.0.1:27017/blogdb";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB error:", err.message));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
