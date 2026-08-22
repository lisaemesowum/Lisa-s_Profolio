import React, { useEffect, useRef, useState } from "react";

import LisaIcon from "../../assets/icon/Lisa-Icon.png";
import "../pages/styling/Chatbot.css";
import { AiTwotoneMessage } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";
import { Lisasinfo } from "../../Lisasinfo";
import { FaAngleDown } from "react-icons/fa";
import ChatForm from "../pages/ChatForm";
import ChatMessage from "../pages/ChatMessage";
function Chatbot() {
  const chatBodyRef = useRef();
  const [chatHistory, setChatHistory] = useState([
    {
      hideInChat: true,
      role: "model",
      text: Lisasinfo.chatbot.greeting,
    },
  ]);
  const [showChatbot, setChatbot] = useState(false);

  // const generateBotResponse = async (history) => {
  //   // helper function to update chat history
  //   const updateHistory = (text) => {
  //     setChatHistory((prev) => [
  //       ...prev.filter((msg) => msg.text !== "Lisa is Thinking......"),
  //       { role: "model", text },
  //     ]);
  //   };
  //   // // format chat history for API REQUEST
  //   // history = history.map(({ role, text }) => ({ role, parts: [{ text }] }));

  //   //  SYSTEM PROMPT: Explains to Gemini exactly who it is and provides the data string source.
  //   const systemInstruction = {
  //     role: "user",
  //     parts: [
  //       {
  //         text: `You are Lisa's friendly portfolio assistant. Use the following context about Lisa to answer user questions concisely, professionally, and naturally. If the answer isn't in this data, politely say you don't know or suggest they contact Lisa using her email link.

  //       LISA'S PORTFOLIO CONTEXT:
  //       ${JSON.stringify(Lisasinfo, null, 2)}`,
  //       },
  //     ],
  //   };
  //   const formattedHistory = userHistory.map(({ role, text }) => ({
  //     role: role === "user" ? "user" : "model",
  //     parts: [{ text: String(text) }],
  //   }));
  //   // Inject the system context directly at the front of the text payload array stream
  //   const contentsPayload = [systemInstruction, ...formattedHistory];

  //   const requestOptions = {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //       // "x-goog-api-key": import.meta.env.VITE_GEMINI_API_KEY,
  //     },
  //     body: JSON.stringify({
  //       contents: contentsPayload,
  //     }),
  //   };
  //   try {
  //     // MAKE THE API CALL
  //     const response = await fetch(
  //       `${import.meta.env.VITE_API_URL}?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
  //       requestOptions,
  //     );
  //     const data = await response.json();
  //     if (!response.ok)
  //       throw new Error(
  //         data.error.message ||
  //           "Sorry, Lisa is a little busy right now. Please try again in a moment. 😊Something went wrong!",
  //       );
  //     const apiResponseText = data.candidates[0].content.parts[0].text
  //       .replace(/\*\*(.*?)\*\*/g, "$1")
  //       .trim();
  //     if (!apiResponseText) {
  //       updateHistory(
  //         "Hmm, I couldn't generate a response right now. Please try again.",
  //       );
  //       return;
  //     }
  //     updateHistory(apiResponseText);
  //   } catch (error) {
  //     console.log(error);
  //     updateHistory(
  //       "Sorry, I'm having trouble connecting right now. Please try again.",
  //     );
  //   }
  // };
  const generateBotResponse = async (userHistory) => {
    // Helper function to update chat history cleanly
    const updateHistory = (text) => {
      setChatHistory((prev) => [
        ...prev.filter((msg) => msg.text !== "Lisa is Thinking......"),
        { role: "model", text },
      ]);
    };

    // 💡 SYSTEM PROMPT: Explains to Gemini exactly who it is and provides the data string source.
    const systemInstruction = {
      role: "user",
      parts: [
        {
          text: `You are Lisa's friendly portfolio assistant. Use the following context about Lisa to answer user questions concisely, professionally, and naturally. If the answer isn't in this data, politely say you don't know or suggest they contact Lisa using her email link.
        
        LISA'S PORTFOLIO CONTEXT:
        ${JSON.stringify(Lisasinfo, null, 2)}`,
        },
      ],
    };
    // Filter out the initial hidden system context message if it's passed from ChatForm
    const cleanUserHistory = userHistory.filter((msg) => !msg.hideInChat);

    // 💡 Fixed: Maps the conversation history into standard Gemini format while maintaining plain strings
    const formattedHistory = userHistory.map(({ role, text }) => ({
      role: role === "user" ? "user" : "model",
      parts: [{ text: String(text) }],
    }));

    // Inject the system context directly at the front of the text payload array stream
    const contentsPayload = [systemInstruction, ...formattedHistory];

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: contentsPayload,
      }),
    };

    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

      //  Debugging Step: Check if your environment variables are loading correctly
      if (!apiUrl || !apiKey) {
        throw new Error(
          "Missing Environment Variables! Check your .env file setup.",
        );
      }
      const response = await fetch(`${apiUrl}?key=${apiKey}`, requestOptions);

      const data = await response.json();

      if (!response.ok) {
        // This will print the precise error from Google's backend servers
        console.error("Google API Response Error Structure:", data);
        throw new Error(data.error?.message || "API Connection failed.");
      }

      if (!data.candidates?.[0]?.content?.parts?.[0]?.text) {
        updateHistory(
          "Hmm, I couldn't generate a response right now. Please try again.",
        );
        return;
      }

      const apiResponseText = data.candidates[0].content.parts[0].text
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .trim();

      updateHistory(apiResponseText);
    } catch (error) {
      // Check your browser developer console inspect tool to read this exact message output!
      console.error("CRITICAL CHATBOT ERROR:", error);
      updateHistory(
        "Sorry, I am  a little busy right now. Please try again in a moment. 😊",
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
    <div className={`chat-container ${showChatbot ? "show-chatbot" : ""}`}>
      <button onClick={() => setChatbot((prev) => !prev)} id="chatbot-toggler">
        <span className="chat-rounded">
          <img src={LisaIcon} alt="Lisa Icon" width="50" height="50" />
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

          <button onClick={() => setChatbot((prev) => !prev)} type="button">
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
          {chatHistory.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}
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
