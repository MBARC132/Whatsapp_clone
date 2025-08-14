import React from "react";
import CheckIcon from '@mui/icons-material/Check';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import "./MessageBubble.css";

function MessageBubble({ message }) {
  const getStatusIcon = () => {
    if (!message.fromMe) return null;
    switch (message.status) {
      case "sent": return <CheckIcon style={{ fontSize: 16 }} />;
      case "delivered": return <DoneAllIcon style={{ fontSize: 16 }} />;
      case "read": return <DoneAllIcon style={{ fontSize: 16, color: "blue" }} />;
      default: return null;
    }
  };

  return (
    <div className={`message-bubble ${message.fromMe ? "sent" : "received"}`}>
      <p>{message.text}</p>
      <span className="message-info">
        {message.time} {getStatusIcon()}
      </span>
    </div>
  );
}

export default MessageBubble;
