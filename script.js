const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const card = document.getElementById("card");
const heartsContainer = document.querySelector(".hearts");

/* -----------------------------
   INITIAL POSITION BESIDE YES
------------------------------ */

const yesRect = yesBtn.getBoundingClientRect();
const cardRect = card.getBoundingClientRect();

let x = yesRect.right - cardRect.left + 20; // spacing
let y = yesRect.top - cardRect.top;

let vx = 0;
let vy = 0;

noBtn.style.position = "absolute";
noBtn.style.left = `${x}px`;
noBtn.style.top = `${y}px`;

/* -----------------------------
   TUNING
------------------------------ */

const panicRadius = 120;
const acceleration = 0.6;
const friction = 0.85;
const maxSpeed = 8;
const padding = 10;

/* -----------------------------
   CURSOR AVOIDANCE (CARD-LOCAL)
------------------------------ */

card.addEventListener("mousemove", (e) => {
  const rect = noBtn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  const dx = cx - e.clientX;
  const dy = cy - e.clientY;
  const dist = Math.hypot(dx, dy);

  if (dist === 0 || dist > panicRadius) return;

  const force = (panicRadius - dist) / panicRadius;

  vx += (dx / dist) * force * acceleration;
  vy += (dy / dist) * force * acceleration;
});

/* -----------------------------
   MAIN LOOP (CARD-CLAMPED)
------------------------------ */

function update() {
  vx *= friction;
  vy *= friction;

  const speed = Math.hypot(vx, vy);
  if (speed > maxSpeed) {
    vx = (vx / speed) * maxSpeed;
    vy = (vy / speed) * maxSpeed;
  }

  x += vx;
  y += vy;

  const rect = noBtn.getBoundingClientRect();
  const maxX = card.clientWidth - rect.width - padding;
  const maxY = card.clientHeight - rect.height - padding;

  if (x < padding) { x = padding; vx = 0; }
  if (y < padding) { y = padding; vy = 0; }
  if (x > maxX) { x = maxX; vx = 0; }
  if (y > maxY) { y = maxY; vy = 0; }

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  requestAnimationFrame(update);
}

update();

/* -----------------------------
   FLOATING HEARTS
------------------------------ */

setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}, 400);

/* -----------------------------
   CONFETTI
------------------------------ */

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

function launchConfetti() {
  confetti = Array.from({ length: 200 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 4,
    dx: Math.random() * 4 - 2,
    dy: Math.random() * 4 + 2
  }));
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confetti.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = "#ff4d6d";
    ctx.fill();
    c.x += c.dx;
    c.y += c.dy;
  });
  requestAnimationFrame(drawConfetti);
}

/* -----------------------------
   YES BUTTON
------------------------------ */

yesBtn.addEventListener("click", () => {
  launchConfetti();
  drawConfetti();

  card.innerHTML = `
    <h1>SHE SAID YES!!!!! 💕</h1>
    <p class="question">
      wala ka naman choice HAHAHAHAHA 😌❤️<br>
      Valentine’s Day is ours.
    </p>
  `;
});
