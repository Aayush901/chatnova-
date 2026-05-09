const Message = require("../models/Message");

exports.sendMessage = async (req, res) => {
  const { receiverId, message } = req.body;

  const newMsg = await Message.create({
    senderId: req.user,
    receiverId,
    message
  });

  res.json(newMsg);
};

exports.getMessages = async (req, res) => {
  const messages = await Message.find({
    $or: [
      { senderId: req.user, receiverId: req.params.id },
      { senderId: req.params.id, receiverId: req.user }
    ]
  });

  res.json(messages);
};