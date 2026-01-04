/*
  Example ESP32 sketch (pseudo-code)
  - Sends JSON sensor data over WiFi MQTT
  - Reacts to laser fence interrupts and publishes alerts
*/

// WiFi and MQTT config
const char* ssid = "YOUR_SSID";
const char* password = "YOUR_PASS";
const char* mqtt_server = "192.168.1.100"; // change

// Pseudo-code: use PubSubClient in real sketch
void setup() {
  // setup WiFi, MQTT, sensors
}

void loop() {
  // read sensors, publish JSON to topic agri/device/<id>/sensors
}
