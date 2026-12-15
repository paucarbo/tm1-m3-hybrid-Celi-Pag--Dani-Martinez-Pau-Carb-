// =========================================
// Hybrid project — Arduino side
// Libraries: Simple Web Serial (+ Arduino_JSON)
// Rules: call WebSerial.check() every loop, no long delay(),
//        no Serial.print() (use the "debug" event instead).
// =========================================

#include <SimpleWebSerial.h>

SimpleWebSerial WebSerial;

// ---- Pins ----
const int sensorPin = A0;  // example: potentiometer, LDR or FSR
const int ledPin = 9;      // example: LED on a PWM pin

// ---- State received from the web ----
String state = "idle";

// ---- Values for send-on-change ----
int lastSent = -1;
unsigned long lastSendTime = 0;

// =========================================
// Incoming events (keep callbacks short: store, do not wait)
// =========================================
void onState(JSONVar data) {
  state = (const char*) data;
}

void onHello(JSONVar data) {
  lastSent = -1;  // forces the next reading to be sent
  WebSerial.send("debug", "hello received");
}

// =========================================
// Inputs: read sensors and send events when they change
// =========================================
void readSensors() {
  int sensor = map(analogRead(sensorPin), 0, 1023, 0, 100);

  bool changed = abs(sensor - lastSent) >= 2;        // ignore small noise
  bool waited = millis() - lastSendTime >= 30;       // max ~33 messages per second

  if (changed && waited) {
    WebSerial.send("sensor", sensor);
    lastSent = sensor;
    lastSendTime = millis();
  }
}

// =========================================
// Outputs: one small step per loop
// =========================================
void updateOutputs() {
  if (state == "idle") {
    // example: slow breathing light
    int level = (sin(millis() / 500.0) + 1) * 60;
    analogWrite(ledPin, level);
  } else if (state == "play") {
    analogWrite(ledPin, map(lastSent, 0, 100, 0, 255));
  } else if (state == "end") {
    analogWrite(ledPin, 255);
  }
}

void setup() {
  Serial.begin(57600);  // same as baudRate in web/js/main.js
  pinMode(ledPin, OUTPUT);

  WebSerial.on("state", onState);
  WebSerial.on("hello", onHello);
}

void loop() {
  WebSerial.check();   // 1. listen to the web
  readSensors();       // 2. read inputs, send if changed
  updateOutputs();     // 3. drive outputs
}
