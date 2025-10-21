const GRID_SIZE = 20;
let headX = 20;
let headY = 260;
let foodX;
let foodY;
let xDir = 1;
let yDir = 0;

function setup() {
    createCanvas(600,600);
    frameRate(3);
   foodX = newFoodCoordinate ();
   foodY = newFoodCoordinate ();
}

 function isSnakeOverFood () {
      if (isSnakeOverFood()) {
        return foodX === 0 || foodX === width - GRID_SIZE || foodY === 0 || foodY === height - GRID_SIZE;
 }
    
    if (newFoodCoordinate());
    foodX += GRID_SIZE * xDir
    foodY += GRID_SIZE * yDir
}

function draw() {
    background(0);
  fill (255, 255, 0);
  circle (foodX, foodY, GRID_SIZE);
  if (!gameOver()) {
    headX += GRID_SIZE * xDir
    headY += GRID_SIZE * yDir
    fill (200, 0, 90);
     square (headX, headY, GRID_SIZE);
  }
   

}

function newFoodCoordinate() {
  let numberOfCells = (width - GRID_SIZE * 2) / GRID_SIZE;
  let gridCell = floor(random(numberOfCells));
  return gridCell * GRID_SIZE + GRID_SIZE / 2;
}

function gameOver() {
  return headX === 0 || headX === width - GRID_SIZE || headY === 0 || headY === height - GRID_SIZE;

}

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

  



