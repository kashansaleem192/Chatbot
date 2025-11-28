import { useRef, useState, useEffect } from "react";
import ChatForm from "./Components/ChatForm";
import ChatMessage from "./Components/ChatMessage";

const App = () => {
  const [chatHistory, setChatHistory] = useState([]);
  const chatBodyRef = useRef();

  // Scroll to bottom on new message
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [chatHistory]);

  // Update last "Thinking..." message or add new bot response
  const updateHistory = (text) => {
    setChatHistory((prev) => {
      const newHistory = [...prev];
      const lastThinkingIndex = newHistory.findIndex(
        (msg) => msg.text === "Thinking..."
      );
      if (lastThinkingIndex !== -1) {
        newHistory[lastThinkingIndex] = { role: "model", text };
      } else {
        newHistory.push({ role: "model", text });
      }
      return newHistory;
    });
  };

  // Bot response function
  const generateBotResponse = async (history) => {
    // Add Thinking message only if not already present
    setChatHistory((prev) => {
      const hasThinking = prev.some((msg) => msg.text === "Thinking...");
      if (!hasThinking) {
        return [...prev, { role: "model", text: "Thinking..." }];
      }
      return prev;
    });

    // Format history for API
    const formattedHistory = history.map(({ role, text }) => ({
      role,
      parts: [{ text }],
    }));

    try {
      const response = await fetch(import.meta.env.VITE_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: formattedHistory }),
      });

      const data = await response.json();
      if (!response.ok)
        throw new Error(data?.error?.message || "Something went wrong!");

      const apiResponseText = data?.candidates?.[0]?.content?.[0]?.text
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .trim();

      updateHistory(apiResponseText);
    } catch (error) {
      console.error(error);
      updateHistory(
        "Sorry, I couldn't process your request. Please try again."
      );
    }
  };

  return (
    <div className="container">
      <div className="chatbot-popup">
        {/* Header */}
        <div className="chat-header">
          <div className="header-info">
            <span className="chatbot-icon">🤖</span>
            <h2 className="logo-text">Chatbot</h2>
          
          </div>
        </div>

        {/* Chat Body */}
        <div className="chat-body" ref={chatBodyRef}>
          {/* Initial Bot Message */}
          <div className="message bot-message">
            <span className="chatbot-icon">🤖</span>
            <p className="message-text">
              Hey there! <br /> How can I help you today?
            </p>
          </div>

          {/* Dynamic Chat History */}
          {chatHistory.map((chat, index) => (
            <ChatMessage key={index} chat={chat} />
          ))}

          {/* Footer / Input */}
          <div className="chat-footer">
            <ChatForm
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
              generateBotResponse={generateBotResponse}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
