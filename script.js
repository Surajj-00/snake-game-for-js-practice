
const board = document.querySelector('.game-board');
const blockHeight = 30;
const blockWidth = 30;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

const blocks = [];
let snake = [{ x: 1, y: 3 }];

const modal = document.querySelector('.modal');
const startButton = document.querySelector('.btn-start');
const restartButton = document.querySelector('.btn-restart');
const startGame = document.querySelector('.start-game');
const gameOver = document.querySelector('.game-over');

const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time');

let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = `00-00`;

highScoreElement.innerText = highScore;


let direction = "up";
let intervalId = null;
let timerIntervalId = null;
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols)
};


// for loop: to print rows-cols (0-0, 0-1)
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement('div');
    block.classList.add('block');
    board.appendChild(block);
    // block.innerText = `${row}-${col}`;
    blocks[`${row}-${col}`] = block;
  }
}


// render snake, food in blocks
function render() {

  // rendering food on block
  blocks[`${food.x}-${food.y}`].classList.add('food');

  let head = null;

  // move snake into diff directions
  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }

  // if snake head collide to corner/edges then game will over 
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervalId);
    modal.style.display = "flex";
    startGame.style.display = "none";
    gameOver.style.display = "flex";
    return;

  }

  // if snake head & food location same, remove food then recalculate food position & add snake head
  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove('food');
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols)
    };
    blocks[`${food.x}-${food.y}`].classList.add('food');
    snake.unshift(head);

    score += 10;
    scoreElement.innerText = score;
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore);
    }
  }

  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
  });

  snake.unshift(head);
  snake.pop();
  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.add('fill');
  });



}

// event listener to control snake direction through keyboard
addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    direction = "up";
  }

  else if (event.key === "ArrowDown") {
    direction = "down";
  }

  else if (event.key === "ArrowLeft") {
    direction = "left";
  }

  else if (event.key === "ArrowRight") {
    direction = "right";
  }

});


// start button functionality
startButton.addEventListener("click", () => {
  intervalId = setInterval(() => {
    render();
  }, 400);

  timerIntervalId = setInterval(() => {
    let [min, sec] = time.split("-").map(Number);

    if (sec == 59) {
      min += 1;
      sec = 0;
    } else (sec += 1);

    time = `${min}-${sec}`; 
    timeElement.innerText = time;

  },1000);

  modal.style.display = 'none';
});

restartButton.addEventListener("click", restartGame);

// restart the game
function restartGame() {

  blocks[`${food.x}-${food.y}`].classList.remove('food');

  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
  });

  score = 0;
  time = `00-00`;

  scoreElement.innerText = score;
  timeElement.innerText = time;
  highScoreElement.innerText = highScore;


  modal.style.display = "none";

  snake = [{ x: 1, y: 4 }];
  // direction = 'down';
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
  };

  intervalId = setInterval(() => {
    render();
  }, 400);

}
