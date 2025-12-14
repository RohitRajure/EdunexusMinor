import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Routes
import aiRoutes from "./routes/aiRoutes.js";
import alarmRoutes from "./routes/alarmRoutes.js";
import themeRoutes from "./routes/themeRoutes.js";
import certificateRoutes from "./routes/certificates.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// ======================
// MIDDLEWARE
// ======================
app.use(cors());
app.use(express.json());

// ======================
// ROUTES
// ======================
app.use("/api", aiRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/alarms", alarmRoutes);
app.use("/theme", themeRoutes);
app.use("/api/auth", authRoutes);

// ======================
// DATABASE CONNECTION
// ======================
mongoose
  .connect("mongodb://127.0.0.1:27017/alarmdb")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// ======================
// TEST ROUTE
// ======================
app.get("/", (req, res) => {
  res.send("Edunexus Backend running...");
});

// ======================
// SERVER
// ======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
