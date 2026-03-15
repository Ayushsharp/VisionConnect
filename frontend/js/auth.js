function signup(){

    const user =
    document.getElementById("username").value;
    
    const pass =
    document.getElementById("password").value;
    
    localStorage.setItem(user,pass);
    
    alert("Signup successful");
    
    }
    
    function login(){
    
    const user =
    document.getElementById("username").value;
    
    const pass =
    document.getElementById("password").value;
    
    const saved =
    localStorage.getItem(user);
    
    if(saved===pass){
    
    alert("Login success");
    
    window.location="index.html";
    
    }else{
    
    alert("Invalid login");
    
    }
    
    }