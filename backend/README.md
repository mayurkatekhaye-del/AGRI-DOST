# Backend

Start: `npm install` then `npm run dev`
Configure `.env` or copy `.env.example`

Endpoints:
- `POST /auth/register` {username,password}
- `POST /auth/login` {username,password}
- `GET /api/me` (Bearer token)
- `GET /api/farms`
- `POST /api/farms`
- `GET /api/sensors/recent`

WebSocket: socket.io on same port, emits `sensor` on MQTT messages.

MQTT: connect to `process.env.MQTT_URL` (default mqtt://localhost:1883). MQTT topics: `agri/...`.