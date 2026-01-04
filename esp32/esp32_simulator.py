import time
import json
import random
import paho.mqtt.client as mqtt

MQTT_HOST = 'localhost'
MQTT_PORT = 1883

client = mqtt.Client()
client.connect(MQTT_HOST, MQTT_PORT, 60)

device_id = 'esp32-sim-1'

try:
    while True:
        payload = {
            'device_id': device_id,
            'soil_moisture': random.randint(20, 80),
            'temperature': round(20 + random.random()*10, 1),
            'timestamp': time.time()
        }
        client.publish('agri/device/'+device_id+'/sensors', json.dumps(payload))
        # occasionally simulate laser fence alert
        if random.random() < 0.05:
            alert = {'device_id': device_id, 'type': 'laser_alert', 'severity': 'high', 'ts': time.time()}
            client.publish('agri/device/'+device_id+'/alerts', json.dumps(alert))
        time.sleep(2)
except KeyboardInterrupt:
    client.disconnect()
