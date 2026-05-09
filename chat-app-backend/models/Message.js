const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  text: {
    type: String,
  },
  file: {
    type: String,
  },
  type: {
    type: String,
    required: true
  },
  sender: {
    type: String,
    required: true
  },
  room: {
    type: String,
    required: true
  },
  time: {
    type: String,
  },
  seen: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model("Message", messageSchema);