//login and logout code
let loginstatus=localStorage.getItem("isLoggedIn")
let authbtn=document.getElementById("authbtn");
if(loginstatus==="true"){
    authbtn.textContent="Logout"
}else{
    authbtn.textContent="Login"
}

authbtn.addEventListener("click",()=>{
    if(loginstatus ==="true"){
        localStorage.removeItem("isLoggedIn")
    }
    
    window.location.href="login.html"
})

//applications link
let applicationslink=document.getElementById("applicationsLink");
applicationslink.addEventListener("click",(e)=>{
     e.preventDefault();
    window.location.href="applications.html";
});

//interviews link
let interviewslink=document.getElementById("interviewsLink");
interviewslink.addEventListener("click",(e)=>{
     e.preventDefault();
    window.location.href="interviews.html";
})
