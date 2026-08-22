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

    // Update chat history with the user's message and a response placeholder.
    setChatHistory([
      ...updatedHistory,
      { role: "model", text: "Lisa is Thinking......" },
    ]);

    // Use the newly created history rather than the stale render snapshot.
    generateBotResponse(updatedHistory);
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
