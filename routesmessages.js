
const express = require('express');
const router = express.Router();
const { sendMessage, getMessages } = require('../db/demoDB');

// Get messages between two users
router.get('/:user1/:user2', (req, res) => {
  const { user1, user2 } = req.params;
  const msgs = getMessages(user1, user2);
  res.json(msgs);
});

// Send a message
router.post('/', (req, res) => {
  const { from, to, text } = req.body;
  if(!from || !to || !text) {
    return res.status(400).json({ message: "All fields required" });
  }
  const message = sendMessage(from, to, text);
  res.status(201).json(message);
});

module.exports = router;
