const users=[

    {name:"Devesh",points:120},
    
    {name:"Alex",points:80},
    
    {name:"Ravi",points:60}
    
    ];
    
    const box=
    document.getElementById("leaders");
    
    users.forEach(u=>{
    
    const div=document.createElement("div");
    
    div.innerHTML=`${u.name} - ${u.points} pts`;
    
    box.appendChild(div);
    
    });