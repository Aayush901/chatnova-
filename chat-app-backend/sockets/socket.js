const Message = require("../models/Message");
const { encrypt, decrypt } = require("../utils/crypto");

const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinRoom", (room) => {
      socket.join(room);
    });

    socket.on("sendMessage", async (data) => {
      try {
        // 🔐 Encrypt text only
        if (data.type === "text") {
          data.text = encrypt(data.text);
        }

        const newMsg = new Message(data);
        await newMsg.save();

        // 🔓 Decrypt before sending to UI
        let sendData = { ...data };

        if (sendData.type === "text") {
          sendData.text = decrypt(sendData.text);
        }

        io.to(data.room).emit("receiveMessage", sendData);

      } catch (err) {
        console.log("Encryption Error:", err);
      }
    });
  });
};

module.exports = socketHandler;