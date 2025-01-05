import { WebSocketServer } from 'ws';

const websocketServer = new WebSocketServer({ port: 8080 });

websocketServer.on('connection', (ws) => {
  console.log('New WebSocket connection');

  ws.on('message', (message) => {
    console.log('Received message:', message.toString());
  });
});

export default websocketServer;
