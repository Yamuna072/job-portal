let loginform=document.getElementById("loginform")
let email=document.getElementById("email")
let password=document.getElementById("password")
let message=document.getElementById("message")

loginform.addEventListener("submit",(e)=>{
    e.preventDefault();

    let emailValue=email.value;
    let passwordValue=password.value;
    
    if(emailValue===""){
      message.textContent="Please Enter your Email";
      return;
    }

    if(passwordValue===""){
        message.textContent="Please Enter your Password";
        return;
    }

    let storedEmail=localStorage.getItem("email");
    let storedPassword=localStorage.getItem("password");

    if(emailValue===storedEmail && passwordValue===storedPassword){
        localStorage.setItem("isLoggedIn","true");

        message.textContent="Login Successful";

        window.location.href="index.html";
    }else{
        message.textContent="Invalid Credentials";
    }

});