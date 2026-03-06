document.addEventListener("DOMContentLoaded", () => {
const movement2 = document.getElementById("movement2");
const movement1 = document.getElementById("movement1");
const image=document.getElementById("images");
const CameraMapping = document.getElementById("cameraMapping");
const imagerect = image.getBoundingClientRect();
const lefttext = document.getElementById("lefttext");
const electricnoise = new Audio("https://image2url.com/r2/default/audio/1772409255885-5b67c9b1-c62c-472c-b09c-08f73cd6e1b6.mp3");
const game = document.getElementById("MainGame");
const lobby = document.getElementById("lobby");
const room1img= document.getElementById("room1img");
const movementbuttonclass = document.querySelectorAll(".movementButton");
let leftPos = 0 ;
let cam=null;

 const cam1 = document.getElementById("Camera1");
const bathroomimg = document.getElementById("bathroomimg");
let GameState="lobby"; 
window.NewGame = NewGame;
// camera changing functions and game state managers
function NewGame(){
GameState="Playing";
cam="room1";
Camcheck();

}

function reboot(){
cam=null;
GameState="lobby";
Camcheck();
}


function Camcheck() {
if ( cam==="room1"){ 
 movementbuttonclass.forEach(button => {
  button.style.display = "none";
});
}
 
  if (GameState === "Playing") {
    game.style.display = "block";
    lobby.style.display= "none";
  } else {
    game.style.display = "none";
  }
}


function CamChange1(){
GameState="Playing";  
   cam= "Camera1";
  Camcheck()
}


//the functions for movement
function soundplay() {
  electricnoise.volume = 1;
   // reset to start
  electricnoise.play();           // actually play it
}

function Buttonleft(){
  
  leftPos += 5;
  image.style.left = leftPos + "px";
    lefttext.textContent = leftPos;
    soundplay();
}
function stopsound(){
  electricnoise.pause();
electricnoise.currentTime = 0;
} 
function Buttonright(){

leftPos -= 5;  
  image.style.left = leftPos + "px";
  lefttext.textContent=leftPos;
  }
  // done with the functons here
  // mouse position 
let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function gameLoop() {
  const rect = movement2.getBoundingClientRect();
const rectL = movement1.getBoundingClientRect();
  const isHoveringR =
    mouseX >= rect.left &&
    mouseX <= rect.right &&
    mouseY >= rect.top &&
    mouseY <= rect.bottom;
    
    
    const isHoveringL =
    mouseX >= rectL.left &&
    mouseX <= rectL.right &&
    mouseY >= rectL.top &&
    mouseY <= rectL.bottom;
if (!isHoveringR && !isHoveringL){
  stopsound()
}
  if (isHoveringR) {
if(leftPos > -290){
Buttonright()
}
soundplay()
if (leftPos=== -290){
  stopsound()
}}
  
  if (isHoveringL){
   if (leftPos < -5){
    Buttonleft()

   }
    if (leftPos===-5){
      stopsound()
    }
  }

  requestAnimationFrame(gameLoop);

}
Camcheck();
gameLoop();

});