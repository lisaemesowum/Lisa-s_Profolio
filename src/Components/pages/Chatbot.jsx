import React, { useEffect, useRef, useState } from "react";

import LisaIcon from "../../assets/icon/Lisa-Icon.png";
import "../pages/styling/Chatbot.css";
import { AiTwotoneMessage } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";

import { FaAngleDown } from "react-icons/fa";
import ChatForm from "../pages/ChatForm";
import ChatMessage from "../pages/ChatMessage";
function Chatbot() {
  const chatBodyRef = useRef();
  const [chatHistory, setChatHistory] = useState([]);
  const [showChatbot, setChatbot] = useState(false);

  const generateBotResponse = async (history) => {
    // helper function to update chat history
    const updateHistory = (text) => {
      setChatHistory((prev) => [
        ...prev.filter((msg) => msg.text !== "Lisa is Thinking......"),
        { role: "model", text },
      ]);
    };
    // format chat history for API REQUEST
    history = history.map(({ role, text }) => ({ role, parts: [{ text }] }));

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": import.meta.env.VITE_GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: history,
      }),
    };
    try {
      // MAKE THE API CALL
      const response = await fetch(
        import.meta.env.VITE_API_URL,
        requestOptions,
      );
      const data = await response.json();
      if (!response.ok)
        throw new Error(
          data.error.message ||
            "Sorry, Lisa is a little busy right now. Please try again in a moment. 😊Something went wrong!",
        );
      const apiResponseText = data.candidates[0].content.parts[0].text
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .trim();
      if (!apiResponseText) {
        updateHistory(
          "Hmm, I couldn't generate a response right now. Please try again.",
        );
        return;
      }
      updateHistory(apiResponseText);
    } catch (error) {
      console.log(error);
      updateHistory(
        "Sorry, I'm having trouble connecting right now. Please try again.",
      );
    }
  };
  useEffect(() => {
    // AUto-scroll wheneverchat history updatea
    chatBodyRef.current.scrollTo({
      top: chatBodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [chatHistory]);

  return (
    <div className={`chat-container ${showChatbot ? 'show-chatbot': ""}`}>
      <button onClick={() => setChatbot((prev) => !prev)} id="chatbot-toggler">
        <span className="chat-rounded">
          <AiTwotoneMessage />
        </span>
        <span className="chat-rounded">
          <IoCloseSharp />
        </span>
      </button>
      <div className="chat-popup">
        {/* Chat Header */}
        <div className="chat-header">
          <div className="chat-herader-info">
            <div className="chat-image">
              <img src={LisaIcon} alt="Lisa Icon" width="50" height="50" />

              <h2 className="chat-text">Hi, I'm Lisa Emesowum!</h2>
            </div>

            <p>How can I help you today?</p>
          </div>

          <button type="button">
            <span className="chat-rounded">
              <FaAngleDown />
            </span>
          </button>
        </div>

        {/* Chat Body */}
        <div ref={chatBodyRef} className="chat-body">
          {/* Bot Message */}
          <div className="chat-message bot-message">
            <img src={LisaIcon} alt="Lisa Icon" width="50" height="50" />

            <p className="chat-message-text">
              Hello! I'm Lisa, my portfolio assistant. How can I help you or
              what would you like to know about me?
            </p>
          </div>

          {/* User Message */}
          {/* render the chat history dynamically */}
          {chatHistory.map((chat, index) => (
            <ChatMessage key={index} chat={chat} />
          ))}

          {/* Bot Response */}
          {/* <div className="chat-message bot-message">
            <img src={LisaIcon} alt="Lisa Icon" width="50" height="50" />

            <p className="chat-message-text">
              I create responsive websites, web apps, and beautiful user
              experiences.
            </p>
          </div> */}
        </div>

        {/* Chat Footer */}
        <div className="chat-fotter">
          <ChatForm
            chatHistory={chatHistory}
            setChatHistory={setChatHistory}
            generateBotResponse={generateBotResponse}
          />
        </div>
      </div>
    </div>
  );
}

export default Chatbot;
