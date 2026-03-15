const topicsAI=[

    "Design Netflix Streaming",
    "Design WhatsApp Messaging",
    "Design URL Shortener",
    "Design Distributed Cache",
    "Design Payment Gateway",
    "Design Notification Service"
    
    ];
    
    function generateTopic(){
    
    const topic =
    topicsAI[Math.floor(Math.random()*topicsAI.length)];
    
    document.getElementById("aiResult").innerText = topic;
    
    }