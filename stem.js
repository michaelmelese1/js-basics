const rockbtn = document.querySelector(".rockbtn")
const paperbtn = document.querySelector(".paperbtn")
const scissorbtn = document.querySelector(".scissorbtn")

const choices = ["rock","paper","scissor"]

function play(player) {
    let computer = choices[Math.floor(Math.random()*3)]
    if (computer === player ) {
        alert("It is draw.")
    }
    else if (computer = "rock" && player === "paper") {
        alert("you won")
    }
    else if (computer = "rock" && player === "scissor") {
        alert("you won")
    }
    else if (computer = "scissor" && player === "paper") {
        alert("you lost")
    }
    else if (computer = "scissor" && player === "rock") {
        alert("you won")
    }
    else if (computer = "paper" && player === "rock") {
        alert("you lost")
    }
    else{
        alert("end")
    }
      
    console.log(computer);
    
}
rockbtn.addEventListener("click",function() {play("rock")})
paperbtn.addEventListener("click",function() {play("paper")})
scissorbtn.addEventListener("click",function() {play("scissor")})
