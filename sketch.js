const GRID_SIZE = 20;
let headX = 20
let headY = 20
let foodX
let foodY
let xDir = 1;
let yDir = 0;
let gameOver = false;
function setup() {
    createCanvas(600,600);
    frameRate(3);
    let numberOfCellsX = width / GRID_SIZE;
    let numberOfCellsY = height / GRID_SIZE;
    let randomCellX = random(numberOfCellsX);
    let randomCellY = random(numberOfCellsY);
    let randomCellFloorX = floor(randomCellX);
    let randomCellFloorY = floor(randomCellY);
    foodX = randomCellFloorX * GRID_SIZE + GRID_SIZE / 2;
    foodY = randomCellFloorY * GRID_SIZE + GRID_SIZE / 2;

}

function draw() {
    background(0);
    square (headX, headY, GRID_SIZE);
    circle (foodX, foodY, GRID_SIZE);
    headX += GRID_SIZE * xDir;
    headY += GRID_SIZE * yDir;
    if (!gameOver) {
        
    }

}
location += speed * direction;
headX += GRID_SIZE;
    function keyPressed() {
  if (keyCode === UP_ARROW) {
    xDir = 0;
    yDir = -1;
  }

  if (keyCode === DOWN_ARROW) {
    xDir = 0;
    yDir = 1;
  }
  

  if (keyCode === LEFT_ARROW) {
    xDir = -1;
    yDir = 0;
  }

   if (keyCode === RIGHT_ARROW) {
    xDir = 1;
    yDir = 0;
  }

    }

  



