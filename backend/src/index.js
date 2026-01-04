require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { initDb } = require('./db');
const { setupMqtt } = require('./mqttClient');
const { setupSocket } = require('./ws');
const authRoutes = require('./routes/auth');
const apiRoutes = require('./routes/api');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/auth', authRoutes);
app.use('/api', apiRoutes);

const port = process.env.PORT || 4000;
const server = http.createServer(app);

initDb().then(pool => {
  global.db = pool;
  setupMqtt();
  setupSocket(server);
  server.listen(port, () => console.log(`Backend listening on ${port}`));
}).catch(err => {
  console.error('DB init error', err);
  process.exit(1);
});
