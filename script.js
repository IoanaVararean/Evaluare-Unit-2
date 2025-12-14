const images=["img/cpu1.png","img/cpu2.png","img/cpu3.png"];
let i=0,t=null;
const img=document.getElementById("monitor-img");
function next(){i=(i+1)%images.length;img.src=images[i];}
function toggle(){t?clearInterval(t):(t=setInterval(next,3000));}
img.addEventListener("dblclick",toggle);
