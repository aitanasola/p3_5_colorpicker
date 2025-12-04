let myFont;
let colorpicker=document.getElementById('colorpicker');
function preload(){
myFont=loadFont("../fonts/AwesomeSerif-LightTall.otf")
}
function setup() {
  var c=createCanvas(400, 400);
  c.parent("canvasWrapper");
}

function draw() {
  background(colorpicker.value);
  textAlign(CENTER);
  textSize(40);
  textFont(myFont);
  text("Hola",width/2,height/2);
}
