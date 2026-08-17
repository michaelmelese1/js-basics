let users = [
    {"name":"abel" , "email" : "abel@gmail.com" , "password" : "12345678", "usernmae":"Superabel"},
    {"name":"abel" , "email" : "abel@gmail.com" , "password" : "12345678", "usernmae":"Superabel"},
    {"name":"abel" , "email" : "abel@gmail.com" , "password" : "12345678", "usernmae":"Superabel"}
]
localStorage.setItem("users", JSON.stringify(users))

const loginform = document.querySelector("#loginform")
const signupform = document.querySelector(".signupform")

if(loginform){
loginform.addEventListener("submit", (event) => { 
    users = JSON.parse(localStorage.getItem("users"))
    event.preventDefault() 
    const fullname = document.querySelector("#fullname")
    const email = document.querySelector("#email")
    const password= document.querySelector("#password")
    let found = false

   for(let user of user){
    if(user.email===email.value && user.password === password.value){
        found = true
    }
   }
    if(found === true){
        window.location.href="index.html"
    }
    else{
        alert("Invalid email or password")
    }
}) 
}
if(signupform){
signupform.addEventListener("submit", (event) => {   

    event.preventDefault() 
    users = JSON.parse(localStorage.getItem("users"))
    const fullname = document.querySelector("#fullname")
    const email = document.querySelector(".email")
    const password= document.querySelector("#password")
    const confirmpassword= document.querySelector("#confirmpassword")
    const username = document.querySelector("#username")
     
    console.log(fullname.value)
    console.log(email.value)
    console.log(username.value)
    console.log(password.value)
    console.log(confirmpassword.value)
    
    if(password.value === confirmpassword.value){
        let newusers = {"fullname": fullname.value , "email": email.value , "password" : password.value , }
        users.push("newuser")
        
    }
})
}
