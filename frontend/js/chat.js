const socket = new WebSocket("ws://localhost:8000/ws");

socket.onmessage = (event)=>{

const chat =
document.getElementById("chat");

chat.innerHTML += `<p>${event.data}</p>`;

}

function sendMsg(){

const msg =
document.getElementById("msg").value;

socket.send(msg);

}