const form = document.querySelector("form")

const email = document.querySelector("#email")

const password = document.querySelector("#password")

const emailValue = "example@gmail.com"
const passwordValue = "pass1234"

form.addEventListener("submit" , (event) => {
    event.preventDefault()
    if(emailValue === email.value && passwordValue === password){
        console.log("Login successfully");
        window.location.href = "review.html"
    }
    else{
        console.log("wrong password or email");
        
    }
})

// addEventListener("checkbox" , (event) =>{
    
// })