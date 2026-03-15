function createMeeting(){

    const topic =
    document.getElementById("topic").value;
    
    const link =
    document.getElementById("link").value;
    
    const meeting={
    topic:topic,
    link:link
    };
    
    localStorage.setItem(
    "meeting",
    JSON.stringify(meeting)
    );
    
    alert("Meeting created");
    
    }