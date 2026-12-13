const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on('connection', (socket)=>{
  console.log('Игрок зашел:', socket.id);
  socket.on('admin-msg', (data)=>{ io.emit('global-msg', data); });
  socket.on('admin-poll', (data)=>{ io.emit('global-poll', data); });
  socket.on('admin-give', (data)=>{ io.emit('global-give', data); });
  socket.on('disconnect', ()=>{ console.log('Вышел:', socket.id); });
});

app.get('/', (req,res)=> res.send('Сервер Кинь Еду работает!'));

const PORT = process.env.PORT || 3000;
server.listen(PORT, ()=> console.log('Server on ' + PORT));
