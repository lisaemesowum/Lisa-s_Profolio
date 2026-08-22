import React, { useRef } from "react";
import { FiSend } from "react-icons/fi";
const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const userMessage = inputRef.current.value.trim();

    if (!userMessage) return;

    // Clear the message input
    inputRef.current.value = "";

    // Create the updated chat history
    const updatedHistory = [
      ...chatHistory,
      { role: "user", text: userMessage },
    ];

    // Update chat history with user's message
    setChatHistory(updatedHistory);

    // Add a "thinking..." placeholder for the bot's response
    setTimeout(() => {
      setChatHistory((history) => [
        ...history,
        { role: "model", text: "Lisa is Thinking......" },
      ]);
      // Generate bot response using the updated history
      generateBotResponse([
        ...chatHistory,
        {
          role: "user",
          text: `Using the details provided above, please address this query: ${userMessage}`,
        },
      ]);
    }, 500);
  };

  return (
    <form action="#" className="chat-form" onSubmit={handleFormSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Type a message..."
        className="chat-message-input"
        required
      />

      <button type="submit" className="send-chat-rounded">
        <FiSend />
      </button>
    </form>
  );
};

export default ChatForm;
