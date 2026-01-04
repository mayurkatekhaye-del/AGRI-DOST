const mqtt = require('mqtt');

function setupMqtt() {
  const url = process.env.MQTT_URL || 'mqtt://localhost:1883';
  const client = mqtt.connect(url);
  client.on('connect', () => {
    console.log('Connected to MQTT broker', url);
    client.subscribe('agri/+/#', err => {
      if (err) console.error('MQTT subscribe error', err);
    });
  });

  client.on('message', async (topic, message) => {
    try {
      const payload = JSON.parse(message.toString());
      // persist to DB
      if (global.db) {
        await global.db.query('INSERT INTO sensor_data(device_id, topic, payload) VALUES($1,$2,$3)', [payload.device_id || null, topic, payload]);
      }
      // emit over websocket
      if (global.io) global.io.emit('sensor', { topic, payload });
    } catch (e) {
      console.error('MQTT message parse error', e);
    }
  });
}

module.exports = { setupMqtt };
