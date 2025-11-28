import React from "react";

const ChatMessage = ({ chat }) => {
  return (
    <div className={`message ${chat.role === "model" ? "bot-message" : "user-message"}`}>
      {chat.role === "model" && <span className="chatbot-icon">🤖</span>}
      <p className="message-text">{chat.text}</p>
    </div>
  );
};

export default ChatMessage;

