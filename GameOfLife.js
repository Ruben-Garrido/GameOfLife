
let currentGrid;
let gameRun = false;
let gameInterval;


function glider (){
    currentGrid = [
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ];
    gameRun = false;
    clearInterval(gameInterval);
    drawGrid(currentGrid);
    startGame();
}

function generateRandomGrid(rows, cols, density = 0.5) {
    let grid = [];
    for (let i = 0; i < rows; i++) {
        grid[i] = [];
        for (let j = 0; j < cols; j++) {
            grid[i][j] = Math.random() < density ? 1 : 0;
        }
    }
    return grid;
}

function startWithRandomGrid() {
    const size = parseInt(document.getElementById('gridSize').value);
    if (size < 5 || size > 100) {
        alert("El tamaño debe estar entre 5 y 100");
        return;
    }
    currentGrid = generateRandomGrid(size, size, 0.3);
    gameRun = false;
    clearInterval(gameInterval);
    drawGrid(currentGrid);
    startGame();
}

function startGame(){
    if(gameRun) return;
    gameRun = true;

    gameInterval = setInterval(() => {
       currentGrid = gameOflife(currentGrid);
         drawGrid(currentGrid);
    }, 200);
    
}

function pauseGame(){
    // pause the game
    gameRun = false;
    clearInterval(gameInterval);

}

function drawGrid(grid){
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");
    const cellSize = canvas.width / grid[0].length;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for(let i = 0; i < grid.length; i++){
        for(let j = 0; j < grid[0].length; j++){
            if(grid[i][j] === 1){
                ctx.fillStyle = "white";
            } else {
                ctx.fillStyle = "Black";
            }
            ctx.fillRect(j * cellSize, i * cellSize, cellSize, cellSize);
            ctx.strokeStyle = "gray";
            ctx.strokeRect(j * cellSize, i * cellSize, cellSize, cellSize);
        }
    }
}

// function to play the game of life
function gameOflife (grid){

  if (!grid || grid.length === 0) return grid;
  let newGrid = JSON.parse(JSON.stringify(grid));
  
  
  //for(let t = 1; t <= turns; t++){// number of turns 

    for(let i = 0; i < grid.length; i++ ){
        for(let j = 0; j < grid[0].length; j++){

            let countLife = 0;
            //valid that this within the limit whith the i and j > o
            if (i > 0 && grid[i-1][j] == 1){
                countLife++;
            }
            if (i < grid.length-1 && grid[i+1][j] == 1){
                countLife++;
            }
            if (j > 0 && grid[i][j-1] == 1){
                countLife++;
            }
            if (j < grid[0].length-1 && grid[i][j+1] == 1){
                countLife++;
            }
           
            if (i > 0 && j > 0 && grid[i-1][j-1] == 1){
                countLife++;
            }
            
            if (i > 0 && j < grid[0].length-1 && grid[i-1][j+1] == 1){
                countLife++;
            }
            
            if (i < grid.length-1 && j > 0 && grid[i+1][j-1] == 1){
                countLife++;
            }
           
            if (i < grid.length-1 && j < grid[0].length-1 && grid[i+1][j+1] == 1){
                countLife++;
            }

            // for the new grid
            // if ----> to count the cells life and chanching the grid
            if(grid[i][j] === 0 && countLife === 3){
                newGrid[i][j] = 1;
            }
            else if(grid[i][j] === 1 && (countLife === 2 || countLife === 3)){
                newGrid[i][j] = 1;
            }
            else{
                newGrid[i][j] = 0;
            }
            
        
        }
    }
    grid = newGrid;
    console.log("response new grid:\n" + grid.map(row => row.join(" ")).join("\n"));

    return grid;
    
  
}

//drawGrid(currentGrid);

