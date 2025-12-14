import mongoose from "mongoose";

const AlarmSchema = new mongoose.Schema({
  time: String,
  label: String,
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Alarm", AlarmSchema);
