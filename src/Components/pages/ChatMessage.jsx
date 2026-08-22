import React from "react";
import LisaIcon from "../../assets/icon/Lisa-Icon.png";

const ChatMessage = ({ message }) => {
  if (message?.hideInChat) {
    return null;
  }
  return (
    <div
      className={`chat-message ${message?.role === "model" ? "bot" : "user"}-message`}
    >
      {message?.role === "model" && (
        <img src={LisaIcon} alt="Lisa Icon" width="50" height="50" />
      )}
      {/* Renders the text content from your chat state update loops */}
      <p className="chat-message-text">{message?.text}</p>
    </div>
  );
};

export default ChatMessage;
