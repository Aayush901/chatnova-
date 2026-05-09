const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const express = require("express");
const http = require("http");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const socketHandler = require("./sockets/socket");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = require("socket.io")(server, {
  cors: {
    origin: "*",
  },
});

socketHandler(io);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});