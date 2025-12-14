import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  userId: String,
  role: String, // user | assistant
  content: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Chat", chatSchema);
