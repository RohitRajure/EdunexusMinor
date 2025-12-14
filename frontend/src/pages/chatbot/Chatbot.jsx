import React, { useState } from "react";
import "./Chat.css";
import TypingText from "./TypingText";

export default function Chatbot() {
  const [userMessage, setUserMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!userMessage && !file) return;

    const formData = new FormData();
    formData.append("message", userMessage);
    if (file) formData.append("file", file);

    setChat((prev) => [...prev, { from: "user", text: userMessage || "📎 File uploaded" }]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/ask-ai", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      setChat((prev) => [...prev, { from: "bot", text: data.reply }]);
    } catch {
      setChat((prev) => [...prev, { from: "bot", text: "⚠️ File processing error." }]);
    } finally {
      setUserMessage("");
      setFile(null);
      setLoading(false);
    }
  };

  return (
    <div className="chat-wrapper">
      <div className="chatbot-box">
        <h3>AI Chatbot</h3>

        <div className="chat-area">
          {chat.map((msg, i) => (
            <div key={i} className={msg.from === "user" ? "user-msg" : "bot-msg"}>
              {msg.from === "bot" ? <TypingText text={msg.text} /> : msg.text}
            </div>
          ))}
          {loading && <div className="bot-msg">Typing...</div>}
        </div>

        <div className="input-wrapper">
          <input
            type="file"
            accept=".pdf,image/*"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <input
            type="text"
            value={userMessage}
            onChange={(e) => setUserMessage(e.target.value)}
            placeholder="Ask something about the file..."
            className="chat-input"
          />
        </div>

        <button className="send-btn" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}
