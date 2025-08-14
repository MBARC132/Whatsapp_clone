import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./components/Sidebar";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import TopBar from "./components/TopBar";
import './App.css';

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedChat, setSelectedChat] = useState(null);
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/conversations");
        const formattedChats = res.data.map((conv) => ({
          id: conv._id,
          name: conv.lastMessage.name || conv._id,
          lastMessage: conv.lastMessage.body || "",
          time: new Date(conv.lastMessage.timestamp).toLocaleTimeString(),
          avatar: "https://via.placeholder.com/40", 
          wa_id: conv._id,
          messages: [], 
        }));
        setChats(formattedChats);
      } catch (err) {
        console.error("Error fetching conversations:", err);
      }
    };

    fetchConversations();
  }, []);

  const handleSelectChat = async (chat) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/messages/${chat.wa_id}`);
      setSelectedChat({ ...chat, messages: res.data.map((msg) => ({
        id: msg.msg_id,
        text: msg.body,
        fromMe: msg.direction === "out",
        time: new Date(msg.timestamp).toLocaleTimeString(),
        status: msg.status,
      }))});
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  };

  return (
    <div>
      <TopBar />
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <ChatList chats={chats} onSelectChat={handleSelectChat} />
      <ChatWindow selectedChat={selectedChat} />
    </div>
  );
}
