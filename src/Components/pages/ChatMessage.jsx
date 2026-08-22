import React from "react";
import LisaIcon from "../../assets/icon/Lisa-Icon.png";

const ChatMessage = ({ chat }) => {
  return (
    !chat.hideInChat && (
      <div
        className={`chat-message ${chat.role === "model" ? "bot" : "user"}-message `}
      >
        {chat.role === "model" && (
          <img src={LisaIcon} alt="Lisa Icon" width="50" height="50" />
        )}
        {/* from the chatForm text */}
        <p className="chat-message-text">{chat.text}</p>
      </div>
    )
  );
};

export default ChatMessage;
