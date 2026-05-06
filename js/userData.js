
let user_info = document.getElementById("user_info")
let userName = document.getElementById("userName")
let header_submit = document.getElementById("header_submit")


if(localStorage.getItem("email") && localStorage.getItem("email") == localStorage.getItem("emailAdded") && localStorage.getItem("password") && localStorage.getItem("password") == localStorage.getItem("passwordAdded"))
{
    userName.innerHTML = `Hello ${localStorage.getItem("f_UserName") || "User"}`
    user_info.style.display = "flex"
    header_submit.style.display = "none"
}

let logOut = document.getElementById("log_out")
logOut.addEventListener("click", function (){
    localStorage.clear();
    setTimeout(() => {window.location = "sign_up.html"} , 1500)
})






