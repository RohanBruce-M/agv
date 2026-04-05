const BASE_URL = "http://agv.local";

export async function sendMove(x: number, y: number) {
  await fetch(`${BASE_URL}/move?x=${x}&y=${y}`);
}

export async function startAutonomous() {
  await fetch(`${BASE_URL}/startAuto`);
}

export async function setManualMode() {
  await fetch(`${BASE_URL}/manual`);
}

export async function stopRobot() {
  await fetch(`${BASE_URL}/move?x=0&y=0`);
}

export async function setTarget(lat: number, lon: number) {
  await fetch(`${BASE_URL}/setTarget?lat=${lat}&lon=${lon}`);
}

// GPS
export async function fetchGPS() {
  const res = await fetch(`${BASE_URL}/gps`);
  const text = await res.text();
  const parts = text.split(",");

  return {
    lat: parseFloat(parts[0]),
    lon: parseFloat(parts[1]),
  };
}