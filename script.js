/*Add your JavaScript here*/
var s=0;
var w=0;
var qc=0;

var q1a1 = document.getElementById("q1a1");
var q1a2 = document.getElementById("q1a2");
var q2a1 = document.getElementById("q2a1");
var q2a2 = document.getElementById("q2a2");
var q3a1 = document.getElementById("q3a1");
var q3a2 = document.getElementById("q3a2");

q1a1.addEventListener("click", summer);
q1a2.addEventListener("click", winter);
q2a1.addEventListener("click", winter);
q2a2.addEventListener("click", summer);
q3a1.addEventListener("click", summer);
q3a2.addEventListener("click", winter);

function summer(){
  s++;
  qc++;
  console.log(s);
  if(qc>=3){
    console.log("done.");
  }
}
function winter(){
  w++;
  qc++;
  console.log(w);
  if(qc>=3){
    console.log("done.");
  }
}

if(w>s){
  console.log("winter");
}
else{
  console.log("summer");
}
