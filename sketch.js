//const Engine = Matter.Engine;
//const World = Matter.World;
//const Bodies = Matter.Bodies;

var scary;
var guy, background1;
var maxIllusion=1;
var illuisons=[];
//var world,engine;
var ground1, grassland;
var gameState=0;
function preload(){
grassland=loadImage("grassland.jpg")
}
function setup(){

//engine=Engine.create();
//world=engine.world;

ground1= new ground(displayWidth/2,1000,displayWidth,10);
ground1.visble=true;
    
createCanvas(1000,1000);
guy = new player(100,100);
guy.scale=0.1;

if(frameCount%200===0){
    for(var i=0;i<maxIllusion;i++){
       illuisons.push(new illuison(random(0,1000),random(0,1000)));
    }   
 }
}

function draw(){

background(55);
//Engine.update(engine);
//background1=guy.x+100;
//background1=guy.y+100;

edges=createEdgeSprites();
//guy.bounceOff(edges);

//if(guy.x<background || guy.y<background){
    //=background(grassland); 
//}
//else{
   // background1=background(0);
//}

if(keyDown("w")){
    //guy.position.y=guy.position.y-3;
}
if(keyDown("s")){
    guy.velocityY=3;
}
if(keyDown("d")){
    guy.position.x=guy.position.x+3;
}
if(keyDown("a")){
    guy.velocityX=-3;
}
guy.display();
ground1.display();

for(var i=0;i<maxIllusion;i++){
    illuisons[i].showIlluison();
    illuisons[i].updateY();
 }

drawSprites();
}
function keyPressed(){
if(keyCode===32){
    Matter.Body.setPosition(guy.body, {x: mouseX, y:mouseY});
}
}