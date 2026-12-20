let registerForm=document.getElementById("registerform");
let registerName=document.getElementById("registername");
let registerEmail=document.getElementById("registeremail");
let registerPassword=document.getElementById("registerpassword");
let confirmPassword=document.getElementById("confirmpassword");
let message=document.getElementById("message")

registerForm.addEventListener("submit",(e)=>{
    e.preventDefault()

    let registerNameValue=registerName.value;
    let registerEmailValue=registerEmail.value;
    let registerPasswordValue=registerPassword.value;
    let confirmPasswordValue=confirmPassword.value;


    if(registerNameValue===""){
        message.textContent="Please Enter your name";
        return;
    }
    if(registerEmailValue===""){
        message.textContent="Please Enter your Email";
        return;
    }
    if(registerPasswordValue===""){
        message.textContent="Please Enter your Password";
        return;
    }
    if(confirmPasswordValue===""){
        message.textContent="Please Confirm your Password";
        return;
    }
    if(registerPasswordValue !== confirmPasswordValue ){
        message.textContent="Password is not matching";
        return
    }

    //local storage
    localStorage.setItem("name",registerNameValue)
    localStorage.setItem("email",registerEmailValue)
    localStorage.setItem("password",registerPasswordValue)

    message.textContent="Registration Successful";
    setTimeout(()=>{
        window.location.href="login.html";
    },1000);

})

let print=localStorage.getItem("name");
    console.log(print)