const { Server } = require('socket.io');
const http = require('http');

const server = http.createServer(); 
const io = new Server(server, {
  cors: {
    origin: "http://127.0.0.1:5500",
    methods: ["GET", "POST"]
  }
});

const users = {};

io.on('connection', socket => {

  // new user joined
  socket.on('new-user-joined', name => {
    // console.log("New user", name);
    users[socket.id] = name;
    socket.broadcast.emit('user-joined', name);
  });

  // if a user send message then broadcast to all other user 
  socket.on('send', message => {
    socket.broadcast.emit('receive', { message: message, name: users[socket.id] });
  });

  // if a user left the chat , others are notified
  socket.on('disconnect', message => {
    socket.broadcast.emit('left', users[socket.id]);
    delete users[socket.id];
  });
});

// server.listen(8000, () => {
//   console.log("Socket.IO server running on port 8000");
// });