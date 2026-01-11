// demoDB.js

const users = []; // existing users
const projects = []; // your demo projects

// NEW: messages in memory
const messages = []; 

// Add a message
function sendMessage(from, to, text) {
  const message = {
    from,
    to,
    text,
    timestamp: new Date().toISOString()
  };
  messages.push(message);
  return message;
}

// Get messages between two users
function getMessages(user1, user2) {
  return messages.filter(
    msg => (msg.from === user1 && msg.to === user2) || (msg.from === user2 && msg.to === user1)
  );
}

module.exports = {
  users,
  projects,
  messages,
  sendMessage,
  getMessages
};
