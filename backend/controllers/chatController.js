import Chat from "../models/Chat.js";

export const saveMessage = async (userId, role, content) => {
  await Chat.create({ userId, role, content });
};

export const getChatHistory = async (userId) => {
  return Chat.find({ userId }).sort({ createdAt: 1 }).limit(10);
};
