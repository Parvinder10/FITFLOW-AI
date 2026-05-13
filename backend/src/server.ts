import http from 'http';
import { Server } from 'socket.io';
import app from './app';

import { startWorkflowEngine } from './services/workflowEngine';

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // In production, replace with your frontend URL
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('join', (userId: string) => {
    socket.join(userId);
    console.log(`User ${userId} joined their personal room`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

import { sequelize } from './models';

server.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  
  try {
    // Sync Database
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('Database connected and synchronized');

    // Start Workflow Engine
    startWorkflowEngine();
    console.log('Workflow Engine started');
  } catch (err) {
    console.error('Failed to start backend services:', err);
  }
});

export { io };
