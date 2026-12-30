/** The three layers behind the kart's display: interface, logic, data. */
const F = (px: number, w = 600) => `${w} ${px}px Archivo, "Helvetica Neue", sans-serif`;

export function drawScreens(cv: HTMLCanvasElement[], t: number, apart: number) {
  const W = 640, H = 420, k = cv[0].width / W, // drawn on a 640 × 420 grid, at whatever density the canvas has
    on = (i: number) => { const x = cv[i].getContext("2d")!; x.setTransform(k, 0, 0, k, 0, 0); return x; }, speed = 31 + Math.sin(t * 0.7) * 9;
  let c = on(0); c.clearRect(0, 0, W, H);
  c.fillStyle = `rgba(8,11,20,${1 - apart * 0.06})`; c.beginPath(); c.roundRect(0, 0, W, H, 26); c.fill();
  c.lineCap = "butt"; c.lineWidth = 26; c.strokeStyle = "#26304f"; c.beginPath(); c.arc(215, 220, 140, Math.PI * 0.75, Math.PI * 2.25); c.stroke();
  c.strokeStyle = "#ffc62e"; c.beginPath(); c.arc(215, 220, 140, Math.PI * 0.75, Math.PI * (0.75 + 1.5 * (speed / 60))); c.stroke();
  c.fillStyle = "#fff"; c.textAlign = "center"; c.font = F(112, 700); c.fillText(String(Math.round(speed)), 215, 252); c.font = F(26, 500); c.fillStyle = "#9fb0d8"; c.fillText("km/h", 215, 292);
  c.textAlign = "left"; c.fillText("Battery", 415, 96); c.fillText("Motor", 415, 226);
  c.fillStyle = "#fff"; c.font = F(54, 650); c.fillText("82%", 415, 150); c.fillText(`${Math.round(46 + Math.sin(t * 0.3) * 2)}°C`, 415, 280);
  for (let i = 0; i < 10; i++) { c.fillStyle = i < 8 ? "#3ddc97" : "#26304f"; c.fillRect(415 + i * 18, 166, 13, 14); }
  c.strokeStyle = "#8fc0cc"; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 90; i++) { const x = 60 + i * 5.8, y = 384 - (Math.sin(i * 0.16 + t * 2) + Math.sin(i * 0.05 + t)) * 9; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  if (apart < 0.02) return;

  c = on(1); c.clearRect(0, 0, W, H);
  c.fillStyle = "rgba(15,85,99,.96)"; c.beginPath(); c.roundRect(0, 0, W, H, 26); c.fill();
  const N = [[90, 90, "Pedal"], [90, 210, "Speed"], [90, 330, "Heat"], [320, 150, "Limit"], [320, 280, "Blend"], [540, 210, "Drive"]] as const;
  const E = [[0, 3], [1, 3], [1, 4], [2, 4], [3, 5], [4, 5]]; c.lineWidth = 4;
  for (const [a, b] of E) { const [x1, y1] = N[a], [x2, y2] = N[b]; c.strokeStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.moveTo(x1, y1); c.bezierCurveTo((x1 + x2) / 2, y1, (x1 + x2) / 2, y2, x2, y2); c.stroke(); const u = (t * 0.6 + a * 0.23) % 1, m = (x1 + x2) / 2, q = 1 - u; c.fillStyle = "#fff"; c.beginPath(); c.arc(q ** 3 * x1 + 3 * q * q * u * m + 3 * q * u * u * m + u ** 3 * x2, q ** 3 * y1 + 3 * q * q * u * y1 + 3 * q * u * u * y2 + u ** 3 * y2, 8, 0, 7); c.fill(); }
  c.textAlign = "center"; c.font = F(27, 650); for (const [x, y, n] of N) { c.fillStyle = "#fff"; c.beginPath(); c.roundRect(x - 62, y - 28, 124, 56, 10); c.fill(); c.fillStyle = "#0b3f4a"; c.fillText(n, x, y + 9); }

  c = on(2); c.clearRect(0, 0, W, H);
  c.fillStyle = "rgba(14,18,34,.96)"; c.beginPath(); c.roundRect(0, 0, W, H, 26); c.fill();
  for (let r = 0; r < 9; r++) for (let k = 0; k < 5; k++) { const v = Math.abs(Math.sin(r * 7.3 + k * 3.1 + Math.floor(t * 2 + r) * 0.9)); c.fillStyle = r === 0 ? "#8fc0cc" : r === 1 + (Math.floor(t * 3) % 8) ? "#ffc62e" : "#3b4670"; c.fillRect(44 + k * 114, 42 + r * 39, r === 0 ? 84 : 30 + v * 58, 14); }
}
