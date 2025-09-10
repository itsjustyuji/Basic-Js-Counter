let t=0;
let arr=[];

function add(){
    t=t+1;
    document.getElementById("num").innerText=t;
}
function sub(){
    if(t>0){
        t=t-1;
        document.getElementById("num").innerText=t;
    }
}
function Reset(){
    t=0;
    document.getElementById("num").innerText=t;
}
function save() {
    if (t > 0) {
        arr.push(t);
        document.getElementById("arr").innerText = "Save: " + arr.join(", ");
    }
    t = 0;
    document.getElementById("num").innerText = t; // reset display too
}

document.getElementById("button1").addEventListener("click", add);

document.getElementById("button2").addEventListener("click", sub);  

document.getElementById("reset").addEventListener("click", Reset);

document.getElementById("save").addEventListener("click", save);