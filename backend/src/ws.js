const { Server } = require('socket.io');

function setupSocket(server) {
  const io = new Server(server, { cors: { origin: '*' } });
  global.io = io;
  io.on('connection', socket => {
    console.log('Socket connected', socket.id);
    socket.on('join', room => socket.join(room));
  });
}

module.exports = { setupSocket };
