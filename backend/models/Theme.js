import mongoose from "mongoose";

const ThemeSchema = new mongoose.Schema({
  mode: { type: String, default: "dark" },          // "dark" | "light"
  palette: { type: String, default: "neon" },       // "blue" | "orange" | "neon" | "cyberpunk"
  autoNight: { type: Boolean, default: true },      // auto switch at 7PM
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Theme", ThemeSchema);
