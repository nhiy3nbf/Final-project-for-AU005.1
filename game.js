const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');

const startPage = document.getElementById('startPage');
const gameWrap = document.getElementById('gameWrap');
const startBtn = document.getElementById('startBtn');

const eatSound = document.getElementById('eatSound');
const dieSound = document.getElementById('dieSound');

const GRID = 18;
const TILE = canvas.width / GRID;
const SPEED = 120;

let snake, dir, food, score, timer, running = false;

function randCell() {
  return { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
}

function placeFood() {
  do { food = randCell(); }
  while (snake.some(s => s.x === food.x && s.y === food.y));
}

function startGame() {
  startPage.classList.add('hidden');
  gameWrap.classList.remove('hidden');

  snake = [{ x: 9, y: 9 }];
  dir = { x: 1, y: 0 };
  score = 0;
  scoreEl.textContent = score;
  placeFood();

  running = true;
  clearInterval(timer);
  timer = setInterval(tick, SPEED);
}

function gameOver() {
  running = false;
  clearInterval(timer);
  dieSound.play();
  alert('Game Over! Score: ' + score);
  startPage.classList.remove('hidden');
  gameWrap.classList.add('hidden');
}

function tick() {
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  if (head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID ||
      snake.some(s => s.x === head.x && s.y === head.y)) {
    gameOver();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = score;
    eatSound.play();
    placeFood();
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // food
  ctx.fillStyle = '#000';
  ctx.fillRect(food.x * TILE, food.y * TILE, TILE, TILE);

  // snake
  snake.forEach((s, i) => {
    ctx.fillStyle = i === 0 ? '#333' : '#666';
    ctx.fillRect(s.x * TILE, s.y * TILE, TILE, TILE);
  });
}

// Keyboard
window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if ((k === 'arrowup' || k === 'w') && dir.y !== 1) dir = { x: 0, y: -1 };
  if ((k === 'arrowdown' || k === 's') && dir.y !== -1) dir = { x: 0, y: 1 };
  if ((k === 'arrowleft' || k === 'a') && dir.x !== 1) dir = { x: -1, y: 0 };
  if ((k === 'arrowright' || k === 'd') && dir.x !== -1) dir = { x: 1, y: 0 };
});

// Mobile buttons
document.querySelectorAll('.controls button').forEach(btn => {
  btn.addEventListener('click', () => {
    const d = btn.dataset.dir;
    if (d === 'up' && dir.y !== 1) dir = { x: 0, y: -1 };
    if (d === 'down' && dir.y !== -1) dir = { x: 0, y: 1 };
    if (d === 'left' && dir.x !== 1) dir = { x: -1, y: 0 };
    if (d === 'right' && dir.x !== -1) dir = { x: 1, y: 0 };
  });
});

startBtn.onclick = startGame;