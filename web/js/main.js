// =========================================
// Hybrid project — web side
// Guide: Digital + Tangible guide (course site)
// =========================================

// ---- 1. Connection ----
const connection = SimpleWebSerial.setupSerialConnection({
  requestElement: "connect-button", // the click that opens the port picker
  baudRate: 57600, // same as Serial.begin() in the Arduino sketch
  // logIncomingSerialData: true,   // uncomment to see every message in the console
});

// ---- 2. State (the web owns it in this template) ----
let state = "idle";

function setState(newState) {
  state = newState;
  document.body.dataset.state = state; // CSS shows the matching scene
  sendToObject("state", state); // the object follows
}

// ---- 3. Reactions: one function per incoming event ----
function showSensor(value) {
  document.querySelector("#sensor-value").textContent = value;
  document.documentElement.style.setProperty("--sensor", value / 100);

  // Example rule: touching the object starts the experience
  if (state === "idle" && value > 10) setState("play");
  if (state === "play" && value >= 100) setState("end");
}

connection.on("sensor", showSensor);
connection.on("debug", (message) => console.log("Arduino:", message));

// ---- 4. Outgoing events ----
function sendToObject(name, value) {
  console.log("send", name, value);
  if (connection.ready()) connection.send(name, value);
}

document.querySelector("#restart-button").addEventListener("click", () => {
  setState("idle");
});

// ---- 5. Connection status and resync ----
const status = document.querySelector("#status");
let wasReady = false;

setInterval(() => {
  const ready = connection.ready();
  if (ready && !wasReady) {
    status.textContent = "Object connected";
    status.classList.replace("is-off", "is-on");
    document.querySelector("#connect-button").hidden = true;
    // The Uno restarts when the port opens: wait, then resync
    setTimeout(() => {
      sendToObject("hello", 0);
      sendToObject("state", state);
    }, 2000);
  }
  wasReady = ready;
}, 500);

// ---- 6. Simulation mode: works without the board ----
// Arrow keys change the sensor value. Add one key per event in your list.
let fakeSensor = 0;
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") fakeSensor = Math.min(100, fakeSensor + 10);
  if (event.key === "ArrowDown") fakeSensor = Math.max(0, fakeSensor - 10);
  if (event.key.startsWith("Arrow")) showSensor(fakeSensor);
});
