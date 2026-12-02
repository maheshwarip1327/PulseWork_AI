/*let box=document.getElementById("box");
console.log(box)
box.innerHTML="<h1>Vijay</h1>";
box.style.backgroundColor="purple";
box.style.width="100%";
//Event Listener
function change(){
    box.style.backgroundColor="green"
}

function previous(){
    box.style.backgroundColor="purple"
}*/

let body=document.getElementsByTagName("body")[0];
console.log(body)

function Toggle(){
    body.classList.toggle("dark")
}
