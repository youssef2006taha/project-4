let email = document.getElementById("email")
let password = document.getElementById("password")

let btn_submit = document.getElementById("submit")


btn_submit.addEventListener("click", (e) => {
    e.preventDefault()

    if(email.value == "" || password.value == "")
    {
        alert("please, fill data.")
    }
    else
    {
        if(email.value.trim() == localStorage.getItem("email") && password.value.trim() == localStorage.getItem("password"))
        {
            localStorage.setItem("emailAdded", email.value.trim())
            localStorage.setItem("passwordAdded", password.value.trim())
            setTimeout(() => {window.location = "index.html"}, 1000)
        }
        else
        {
            alert("it's a wrong in data")
        }
    }

})










