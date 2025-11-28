import React, { useRef } from "react";

const ChatForm = ({ setChatHistory, generateBotResponse, chatHistory }) => {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;

    // Add user message
    setChatHistory((history) => [
      ...history,
      { role: "user", text: userMessage },
    ]);
    inputRef.current.value = "";

    // Show temporary thinking message
    setChatHistory((history) => [...history, { role: "model", text: "Thinking..." }]);

    // Call bot API
    generateBotResponse(userMessage);
  };

  return (
    <form onSubmit={handleFormSubmit} className="chat-form">
      <input
        ref={inputRef}
        type="text"
        required
        placeholder="Ask me..."
        className="message-input"
      />
      <button type="submit" className="material-symbols-rounded send-button">
        Send
      </button>
    </form>
  );
};

export default ChatForm;

