# AGRI-DOST

> Smart agriculture management platform (scaffold)

Overview
- Frontend: React + TypeScript + Tailwind
- Backend: Node.js + Express, Socket.IO, MQTT
- AI services: Python Flask stubs (YOLO, disease, irrigation)
- DB: PostgreSQL (+ Timescale extension optional)
- MQTT: mosquitto
- ESP32: example sketch + Python simulator

Quick start (dev, mock hardware)
1. Start infra (Postgres + Mosquitto):

```bash
cd infra
docker-compose up -d
```

2. Start backend

```bash
cd backend
npm install
npm run dev
```

3. Start frontend

```bash
cd frontend
npm install
npm run dev
```

4. Start Python AI services (optional mocks)

```bash
cd ai_services
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python yolov5_service.py
python disease_service.py
python irrigation_engine.py
```

5. Start ESP32 simulator (optional)

```bash
cd esp32
pip install -r requirements.txt
python esp32_simulator.py
```

Files
- backend/: Express API, MQTT bridge, WebSocket
- frontend/: React + TypeScript UI (Vite)
- ai_services/: Python microservice mocks
- esp32/: ESP32 sketch and MQTT simulator
- infra/: docker-compose (Postgres, mosquitto)# AGRI-DOST