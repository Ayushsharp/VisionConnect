let messages =
JSON.parse(localStorage.getItem("messages")) || [];

function render(){

const box =
document.getElementById("messages");

box.innerHTML="";

messages.forEach(m=>{

const div=document.createElement("div");

div.className="message";

div.innerText=m;

box.appendChild(div);

});

}

function addMsg(){

const input =
document.getElementById("msgInput");

messages.push(input.value);

localStorage.setItem(
"messages",
JSON.stringify(messages)
);

input.value="";

render();

}

render();