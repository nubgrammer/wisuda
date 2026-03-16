const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const frame = new Image();
frame.src = "frame2.png";

let images = [null, null, null];



/* =========================
   CENTER CROP IMAGE
========================= */

function drawImageCover(ctx, img, x, y, w, h){

const imgRatio = img.width / img.height;
const frameRatio = w / h;

let sx, sy, sw, sh;

if(imgRatio > frameRatio){

sh = img.height;
sw = sh * frameRatio;
sx = (img.width - sw) / 2;
sy = 0;

}else{

sw = img.width;
sh = sw / frameRatio;
sx = 0;
sy = (img.height - sh) / 2;

}

ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);

}



/* =========================
   DRAW CANVAS
========================= */

function drawCanvas(){

ctx.clearRect(0,0,canvas.width,canvas.height);

if(images[0])
drawImageCover(ctx,images[0],181,102,357,498);

if(images[1])
drawImageCover(ctx,images[1],181,657,357,498);

if(images[2])
drawImageCover(ctx,images[2],181,1209,357,498);

ctx.drawImage(frame,0,0,canvas.width,canvas.height);

}



/* =========================
   LOAD IMAGE
========================= */

function loadImage(input,index){

input.addEventListener("change",function(e){

const file = e.target.files[0];
if(!file) return;

const reader = new FileReader();

reader.onload=function(event){

const img=new Image();

img.onload=function(){

images[index]=img;
drawCanvas();

}

img.src=event.target.result;

}

reader.readAsDataURL(file);

});

}



/* =========================
   DRAG & DROP
========================= */

function setupDrop(dropId,inputId){

const drop=document.getElementById(dropId);
const input=document.getElementById(inputId);

drop.addEventListener("click",()=>input.click());

drop.addEventListener("dragover",(e)=>{

e.preventDefault();
drop.style.borderColor="#4CAF50";

});

drop.addEventListener("dragleave",()=>{

drop.style.borderColor="#ccc";

});

drop.addEventListener("drop",(e)=>{

e.preventDefault();

const file=e.dataTransfer.files[0];

input.files=e.dataTransfer.files;

input.dispatchEvent(new Event("change"));

drop.style.borderColor="#ccc";

});

}



/* =========================
   DOWNLOAD
========================= */

document.getElementById("download").onclick=function(){

const link=document.createElement("a");

link.download="photostrip.png";

link.href=canvas.toDataURL("image/png");

link.click();

}



/* =========================
   INIT
========================= */

loadImage(document.getElementById("foto1"),0);
loadImage(document.getElementById("foto2"),1);
loadImage(document.getElementById("foto3"),2);

setupDrop("drop1","foto1");
setupDrop("drop2","foto2");
setupDrop("drop3","foto3");