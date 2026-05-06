let f_name = document.getElementById("f_name")
let l_name = document.getElementById("l_name")

let email = document.getElementById("email")
let password = document.getElementById("password")

let btn_submit = document.getElementById("submit")


btn_submit.addEventListener("click", (e) => {
    e.preventDefault()

    if(f_name.value == "" || l_name.value == "" || email.value == "" || password.value == "")
    {
        alert("please, fill data.")
    }
    else
    {
        localStorage.setItem("f_UserName", f_name.value.trim())
        localStorage.setItem("UserName", `${f_name.value.trim()} ${l_name.value.trim()}`)
        localStorage.setItem("email", email.value.trim())
        localStorage.setItem("password", password.value.trim())

        setTimeout(() => {window.location = "sign_in.html"}, 1000)
    }

})








