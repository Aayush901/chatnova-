import React, { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const userId = localStorage.getItem("userId");

  // receive message
  useEffect(() => {
  const userId = localStorage.getItem("userId");

  socket.emit("join", userId);   // ✅ VERY IMPORTANT

  socket.on("receiveMessage", (data) => {
    setMessages((prev) => [...prev, data]);
  });

}, []);

  // send message
  const sendMessage = () => {
    if (!message) return;

    const data = {
  senderId: userId,
  receiverId: "69d26d37d91aa77b7419d6c7",  // ✅ your real ID
  message: message
};

    socket.emit("sendMessage", data);
    setMessages((prev) => [...prev, data]);
    setMessage("");
  };

  return (
    <div className="chat-container">

      <div className="sidebar">
        <div className="user">User</div>
      </div>

      <div className="chat-box">

        <div className="messages">
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.senderId === userId ? "sent" : "received"}`}>
              {msg.message}
            </div>
          ))}
        </div>

        <div className="input-area">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type message..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>

      </div>

    </div>
  );
}

export default Chat;