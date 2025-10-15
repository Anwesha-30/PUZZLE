const board = document.getElementById("board");
const shuffleBtn = document.getElementById("shuffle");
const resetBtn = document.getElementById("reset");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");

const popup = document.getElementById("win-popup");
const finalMoves = document.getElementById("final-moves");
const finalTime = document.getElementById("final-time");
const closePopup = document.getElementById("close-popup");

let tiles = [];
const size = 4;
let moves = 0;
let timer = null;
let seconds = 0;

// Format time as mm:ss
function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

function startTimer() {
  if (timer) return;
  timer = setInterval(() => {
    seconds++;
    timerDisplay.textContent = formatTime(seconds);
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  stopTimer();
  seconds = 0;
  timerDisplay.textContent = "00:00";
}

function createBoard() {
  board.innerHTML = "";
  tiles = [];
  moves = 0;
  movesDisplay.textContent = moves;
  resetTimer();

  for (let i = 1; i <= size * size; i++) {
    const tile = document.createElement("div");
    tile.classList.add("tile");
    if (i === size * size) {
      tile.classList.add("empty");
      tile.textContent = "";
    } else {
      tile.textContent = i;
    }
    tile.addEventListener("click", () => moveTile(i));
    board.appendChild(tile);
    tiles.push(tile);
  }
}

function moveTile(num) {
  startTimer();
  const emptyIndex = tiles.findIndex(t => t.classList.contains("empty"));
  const tileIndex = tiles.findIndex(t => t.textContent == num);

  const validMoves = [emptyIndex - 1, emptyIndex + 1, emptyIndex - size, emptyIndex + size];
  if (validMoves.includes(tileIndex)) {
    [tiles[emptyIndex].textContent, tiles[tileIndex].textContent] =
      [tiles[tileIndex].textContent, tiles[emptyIndex].textContent];
    tiles[emptyIndex].classList.remove("empty");
    tiles[tileIndex].classList.add("empty");
    moves++;
    movesDisplay.textContent = moves;
    checkWin();
  }
}

function shuffleBoard() {
  for (let i = 0; i < 500; i++) {
    const randomTile = Math.floor(Math.random() * (size * size - 1)) + 1;
    moveTile(randomTile);
  }
  moves = 0;
  movesDisplay.textContent = moves;
  resetTimer();
}

function resetBoard() {
  createBoard();
}

function checkWin() {
  const current = tiles.map(t => t.textContent);
  const correct = Array.from({ length: size * size - 1 }, (_, i) => (i + 1).toString()).concat("");
  if (JSON.stringify(current) === JSON.stringify(correct)) {
    stopTimer();
    finalMoves.textContent = moves;
    finalTime.textContent = formatTime(seconds);
    popup.classList.remove("hidden");
  }
}

closePopup.addEventListener("click", () => {
  popup.classList.add("hidden");
  resetBoard();
});

shuffleBtn.addEventListener("click", shuffleBoard);
resetBtn.addEventListener("click", resetBoard);

createBoard();
