const startPauseBtn = document.getElementById("startPauseBtn");
const restartBtn = document.getElementById("restartBtn");
let character;
let obstacles = [];
let score = 0;

function startGame(){

    character = new component(30,30,"#74442d",10,120);
    obstacles = new component(10, 200, "#74442d", 300, 120);
    myGameArea.start();

}

function component(width,height, color,x,y){
    this.width = width;
    this.height = height;
    this.x = x;
    this.y = y;
    ctx = myGameArea.context;
}

function updateGameArea(){
    myGameArea.clear();
    obstacles.update();
    character.newPos();
    character.update();
}
