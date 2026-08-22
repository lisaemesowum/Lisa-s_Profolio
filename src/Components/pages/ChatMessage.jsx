// import React from "react";
// import LisaIcon from "../../assets/icon/Lisa-Icon.png";

// const ChatMessage = ({ message }) => {
//   if (message?.hideInChat) {
//     return null;
//   }
//   return (
//     <div
//       className={`chat-message ${message?.role === "model" ? "bot" : "user"}-message`}
//     >
//       {message?.role === "model" && (
//         <img src={LisaIcon} alt="Lisa Icon" width="50" height="50" />
//       )}
//       {/* Renders the text content from your chat state update loops */}
//       <p className="chat-message-text">{message?.text}</p>
//     </div>
//   );
// };

// export default ChatMessage;
import React from "react";
import LisaIcon from "../../assets/icon/Lisa-Icon.png";

const ChatMessage = ({ message }) => {
  if (message?.hideInChat) {
    return null;
  }

  // 💡 HELPER FUNCTION: Converts Markdown links [Label](url) into clean HTML anchor tags
  const renderMessageContent = (text) => {
    if (!text) return "";

    // Split text by lines to preserve paragraphs and formatting structure naturally
    return text.split("\n").map((line, lineIndex) => {
      // RegEx pattern to find Markdown format: [Link Text](URL or mailto:)
      const markdownLinkRegex = /\[(.*?)\]\((.*?)\)/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      // Loop through the line to find all markdown link instances
      while ((match = markdownLinkRegex.exec(line)) !== null) {
        const [fullMatch, linkText, linkUrl] = match;
        const matchIndex = match.index;

        // Add any normal plain text that comes BEFORE the link
        if (matchIndex > lastIndex) {
          parts.push(line.substring(lastIndex, matchIndex));
        }

        // Add the clickable anchor tag link
        parts.push(
          <a
            key={`link-${lineIndex}-${matchIndex}`}
            href={linkUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "gold",
              textDecoration: "underline",
              fontWeight: "600",
              wordBreak: "break-all",
            }}
          >
            {linkText}
          </a>,
        );

        lastIndex = markdownLinkRegex.lastIndex;
      }

      // Add any remaining plain text after the last link on this line
      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      // If no markdown links were found at all, check for raw standard web addresses as a backup
      if (parts.length === 0) {
        const standardUrlRegex = /(https?:\/\/[^\s]+)/g;
        if (standardUrlRegex.test(line)) {
          return (
            <span
              key={lineIndex}
              style={{ display: "block", marginBottom: "4px" }}
            >
              {line.split(standardUrlRegex).map((part, idx) => {
                if (part.match(standardUrlRegex)) {
                  return (
                    <a
                      key={idx}
                      href={part}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "gold", textDecoration: "underline" }}
                    >
                      {part}
                    </a>
                  );
                }
                return part;
              })}
            </span>
          );
        }
        // Return normal lines of text
        return (
          <span
            key={lineIndex}
            style={{ display: "block", marginBottom: "4px" }}
          >
            {line}
          </span>
        );
      }

      // Return the row containing the newly formatted clickable elements
      return (
        <span key={lineIndex} style={{ display: "block", marginBottom: "4px" }}>
          {parts}
        </span>
      );
    });
  };

  return (
    <div
      className={`chat-message ${message?.role === "model" ? "bot" : "user"}-message`}
    >
      {message?.role === "model" && (
        <img src={LisaIcon} alt="Lisa Icon" width="50" height="50" />
      )}
      <div className="chat-message-text">
        {renderMessageContent(message?.text)}
      </div>
    </div>
  );
};

export default ChatMessage;
