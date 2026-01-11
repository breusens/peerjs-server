const { PeerServer } = require('peer');

const port = process.env.PORT || 9000;

const server = PeerServer({
  port: port,
  path: '/peerjs'
});

console.log(`PeerJS server running on port ${port}`);
