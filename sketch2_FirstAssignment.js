//create variables globally
let posx,posy,d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(400,400);


  //local variables (defined)
  d = 100;
  posx = width/2;
  posy = height/2;

}



function draw() {
// This is the bg of my code
// Colors are defined by RGB values that go from 0-255
 background(104,154,237,35);
rectMode(CENTER);
 stroke('green');
 strokeWeight(2);
 fill('navy');
circle(posx,posy,d);
fill('purple');
noStroke();
circle(posx,posy,d/2);
stroke('Gold');
fill('gold');
rect(posx,posy,d/3);
posx += 0.2;
posy += 0.2;




}
