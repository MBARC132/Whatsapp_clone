import React from "react";
import "./ChatList.css";

function ChatList({ chats, onSelectChat }) {
  return (
    <div className="chat-list-column">
      {chats.map((chat, index) => (
        <div
          key={index}
          className="chat-item"
          onClick={() => onSelectChat(chat)}
        >
          <img src={chat.avatar} alt={chat.name} className="chat-avatar" />
          <div className="chat-info">
            <h4>{chat.name}</h4>
            <p>{chat.lastMessage}</p>
          </div>
          <span className="chat-time">{chat.time}</span>
        </div>
      ))}
    </div>
  );
}

export default ChatList;
