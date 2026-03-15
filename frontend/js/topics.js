let topics = JSON.parse(localStorage.getItem("topics")) || [];

function renderTopics(){

const list = document.getElementById("topicList");

list.innerHTML="";

topics.forEach((t,i)=>{

const div=document.createElement("div");

div.className="topic";

div.innerHTML=`

<span>${t.name}</span>

<button onclick="vote(${i})">
🔥 ${t.votes}
</button>

`;

list.appendChild(div);

});

}

function addTopic(){

const input=document.getElementById("topicInput");

if(!input.value) return;

topics.push({
name:input.value,
votes:0
});

localStorage.setItem(
"topics",
JSON.stringify(topics)
);

input.value="";

renderTopics();

}

function vote(i){

topics[i].votes++;

localStorage.setItem(
"topics",
JSON.stringify(topics)
);

renderTopics();

}

renderTopics();