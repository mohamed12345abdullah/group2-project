
var register = document.getElementById("register")
register.addEventListener("submit", async function (e) {
    console.log("hello");
    
    e.preventDefault()
    var name = document.querySelector("input[type = 'text']").value 
    var email = document.querySelector("input[type = 'email']").value
    var password = document.querySelector("input[type = 'password']").value 
    var password2 = document.querySelector("input[type = 'password']").value 
    var info = document.querySelector("input[type = 'text']").value ;

    var data = {

        name: name,
        email: email,
        password: password,
        info: info

    }
    stringdata = JSON.stringify(data)

    var result = await fetch("https://asyut-eng-synd.vercel.app/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: stringdata
    })

    var res = await result.json()

    let message=document.querySelector(".message")
    message.innerHTML=res.message
    console.log(res);


})
var x = true;
function changeColor() {
    console.log(x);
    outback = document.getElementById("back");
    if (x == true) {
        outback.classList.add("dark-mode");
        outback.classList.remove("light-mode");
        x = false;
    } else {
        outback.classList.remove("dark-mode");
        outback.classList.add("light-mode");
        x = true;
    }
}

