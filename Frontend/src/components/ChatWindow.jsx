import React, { useState } from "react";
import axios from "axios";
import "./ChatWindow.css";
import SendIcon from '@mui/icons-material/Send';
import SearchIcon from '@mui/icons-material/Search';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import MessageBubble from "./MessageBubble";
import defaultUser from "../assets/Duser.jpg"; // default avatar

function ChatWindow({ selectedChat }) {
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState(selectedChat?.messages || []);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return; // prevent empty messages

    const messagePayload = {
      wa_id: selectedChat.wa_id,       // recipient ID
      from: "your_business_number",    // your business number
      to: selectedChat.wa_id,
      name: selectedChat.name,
      body: newMessage
    };

    try {
      const res = await axios.post("http://localhost:5000/api/messages", messagePayload);

      // Add the new message to state
      const newMsg = {
        id: res.data.msg_id,
        text: res.data.body,
        sender: "me",
        timestamp: new Date(res.data.timestamp),
        status: res.data.status,
        fromMe: true
      };

      setMessages(prev => [...prev, newMsg]);
      setNewMessage(""); // clear input
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  // Update messages if selectedChat changes
  React.useEffect(() => {
    setMessages(selectedChat?.messages || []);
  }, [selectedChat]);

  return (
    <div className="chat-window">
      {selectedChat ? (
        <>
          {/* Top Chat Header */}
          <div className="chat-header">
            <div className="chat-header-left">
              <img
                src={selectedChat.avatar || defaultUser}
                alt={selectedChat.name}
                className="chat-header-avatar"
              />
              <h2>{selectedChat.name}</h2>
            </div>
            <div className="chat-header-right">
              <SearchIcon className="chat-header-icon" />
            </div>
          </div>

          {/* Messages Area */}
          <div className="chat-messages">
            {messages.length > 0 ? (
              messages.map(msg => (
                <MessageBubble key={msg.id} message={msg} />
              ))
            ) : (
              <p className="no-messages">No messages yet</p>
            )}
          </div>

          {/* Bottom Input Area */}
          <div className="chat-input-area">
            <SentimentSatisfiedAltIcon className="chat-icon" />
            <AttachFileIcon className="chat-icon" />
            <input
              type="text"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSendMessage();
              }}
            />
            <button className="send-button" onClick={handleSendMessage}>
              <SendIcon />
            </button>
          </div>
        </>
      ) : (
        <p className="no-chat">Select a chat to start messaging</p>
      )}
    </div>
  );
}

export default ChatWindow;
