// import React, { useRef } from "react";
// import { FiSend } from "react-icons/fi";
// const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
//   const inputRef = useRef();

//   const handleFormSubmit = (e) => {
//     e.preventDefault();

//     const userMessage = inputRef.current.value.trim();

//     if (!userMessage) return;

//     // Clear the message input
//     inputRef.current.value = "";

//     // Create the updated chat history
//     const updatedHistory = [
//       ...chatHistory,
//       { role: "user", text: userMessage },
//     ];

//     // Update chat history with the user's message and a response placeholder.
//     setChatHistory([
//       ...updatedHistory,
//       { role: "model", text: "Lisa is Thinking......" },
//     ]);

//     // Use the newly created history rather than the stale render snapshot.
//     generateBotResponse(updatedHistory);
//   };

//   return (
//     <form action="#" className="chat-form" onSubmit={handleFormSubmit}>
//       <input
//         ref={inputRef}
//         type="text"
//         placeholder="Type a message..."
//         className="chat-message-input"
//         required
//       />

//       <button type="submit" className="send-chat-rounded">
//         <FiSend />
//       </button>
//     </form>
//   );
// };

// export default ChatForm;

import React, { useRef } from "react";
import { FiSend } from "react-icons/fi";
import { Lisasinfo } from "../../Lisasinfo"; // 💡 Added: Import your info object directly

const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const userMessage = inputRef.current.value.trim();

    if (!userMessage) return;

    // Clear the message input field instantly
    inputRef.current.value = "";

    // Create the updated chat history baseline with the user's message
    const updatedHistory = [
      ...chatHistory,
      { role: "user", text: userMessage },
    ];

    // 💡 INTERCEPT SYSTEM: If the message matches "social media", handle it instantly without Gemini!
    if (userMessage.toLowerCase() === "social media") {
      setChatHistory([
        ...updatedHistory,
        {
          role: "model",
          text: `Here are my official links! Feel free to connect with me:
          
🌐 GitHub: ${Lisasinfo.socials.github}
💼 LinkedIn: ${Lisasinfo.socials.linkedin}
📸 Instagram: ${Lisasinfo.socials.instagram}
🎥 YouTube: ${Lisasinfo.socials.youtube}
📧 Email: ${Lisasinfo.socials.email}`,
        },
      ]);
      return;
    }

    // Standard fallback logic: Update chat history with a response placeholder for general text inputs.
    setChatHistory([
      ...updatedHistory,
      { role: "model", text: "Lisa is Thinking......" },
    ]);

    // Send data to Gemini API for normal conversational prompts.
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
