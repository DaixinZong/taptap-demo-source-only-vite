import './style.css';

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <main class="shell">
    <h1>Star Dodger (Vite + TS)</h1>
    <p>点击光球得分 · 纯源码仓（无预构建成品 / 无 CI）</p>
    <canvas id="canvas" width="480" height="260"></canvas>
    <p>Score: <strong id="score">0</strong></p>
  </main>
`;

const canvas = document.querySelector<HTMLCanvasElement>('#canvas')!;
const scoreEl = document.querySelector<HTMLElement>('#score')!;
const ctx = canvas.getContext('2d')!;

const orb: Orb = { x: 140, y: 120, vx: 2.5, vy: 2.0, r: 24 };
let score = 0;

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
  ctx.fill();

  orb.x += orb.vx;
  orb.y += orb.vy;
  if (orb.x < orb.r || orb.x > canvas.width - orb.r) orb.vx *= -1;
  if (orb.y < orb.r || orb.y > canvas.height - orb.r) orb.vy *= -1;
  requestAnimationFrame(tick);
}

canvas.addEventListener('pointerdown', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
  const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
  if (Math.hypot(x - orb.x, y - orb.y) <= orb.r + 16) {
    score += 1;
    scoreEl.textContent = String(score);
  }
});

tick();
