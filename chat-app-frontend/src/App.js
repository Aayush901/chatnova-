import React, { useEffect, useState, useRef } from "react";
import io from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

function App() {
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);
  const [sender, setSender] = useState("");
  const room = "general";

  const inputRef = useRef();

  // ================= USER + SPLASH =================
  useEffect(() => {
    const name =
      sessionStorage.getItem("name") ||
      prompt("Please Enter your name") ||
      "User";

    sessionStorage.setItem("name", name);
    setSender(name);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // ================= LOAD OLD MSG =================
  const loadMessages = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/messages/${room}`
      );
      setMessages(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= SOCKET =================
  useEffect(() => {
    if (loading) return;

    socket.emit("joinRoom", room);

    const handleMessage = (data) => {
      setMessages((prev) => {
        // 🔥 prevent duplicate messages
        const exists = prev.some(
          (m) =>
            m.text === data.text &&
            m.sender === data.sender &&
            m.time === data.time
        );

        if (exists) return prev;

        return [...prev, data];
      });
    };

    socket.on("receiveMessage", handleMessage);

    loadMessages();

    return () => socket.off("receiveMessage", handleMessage);
  }, [loading]);

  // ================= SEND MSG =================
  const sendMessage = () => {
    if (!msg.trim()) return;

    const data = {
      type: "text",
      text: msg,
      room,
      sender,
      time: new Date().toLocaleTimeString(),
    };

    socket.emit("sendMessage", data); // ONLY SEND

    setMsg("");
  };

  // ================= FILE =================
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const data = {
        type: file.type.startsWith("image") ? "image" : "video",
        file: reader.result,
        room,
        sender,
        time: new Date().toLocaleTimeString(),
      };

      socket.emit("sendMessage", data); // ONLY SEND
    };

    reader.readAsDataURL(file);
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          background: "#0b141a",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          flexDirection: "column",
        }}
      >
        <img
          src="/logo.png"
          alt="logo"
          style={{ width: 160 }}
        />
        <h2>ChatNova</h2>
      </div>
    );
  }

  // ================= UI =================
  return (
    <div style={{ height: "100vh", background: "#0b141a", color: "white" }}>
      
      {/* HEADER */}
      <div style={{
        display: "flex",
        alignItems: "center",
        padding: 10,
        background: "#075e54"
      }}>
        <img src="/logo.png" alt="logo" style={{ width: 40, height: 40 }} />
        <div style={{ marginLeft: 10 }}>
          <b>ChatNova</b>
          <div style={{ fontSize: 12 }}>Room: {room}</div>
        </div>
      </div>

      {/* CHAT */}
      <div style={{
        height: "75vh",
        overflowY: "auto",
        padding: 10
      }}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              textAlign: m.sender === sender ? "right" : "left",
              marginBottom: 10,
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: 10,
                borderRadius: 10,
                maxWidth: "70%",
                background:
                  m.sender === sender ? "#005c4b" : "#202c33",
              }}
            >
              <b>{m.sender}</b>

              {m.type === "text" && <div>{m.text}</div>}

              {m.type === "image" && (
                <img src={m.file} alt="" style={{ width: 200 }} />
              )}

              {m.type === "video" && (
                <video src={m.file} controls style={{ width: 200 }} />
              )}

              <div style={{ fontSize: 10 }}>{m.time}</div>
            </div>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div style={{
        display: "flex",
        padding: 10,
        gap: 10
      }}>
        <input type="file" onChange={handleFile} />

        <input
          ref={inputRef}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type message..."
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 20,
            border: "none"
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "10px 20px",
            background: "#25d366",
            border: "none",
            borderRadius: 20,
            color: "white"
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;