// let score = [50];
// score = 80;
// console.log(score);
// alert('hi');

// let name = prompt("your name please");
// let birthYear = prompt("birth year");
// let curentYear = 2026;
// let age = curentYear - birthYear
// console.log(`Hello,Your Name is ${name}.and you are ${age} years old`)
// if (age>=20) {
//     console.log('you can drive')
// }
// else if(age<20){
//     console.log('you can not drive!')
// }


// // // // const fruits = ["Banana", "Orange", "Apple", "Mango"];
// // // // console.log(fruits[0])
// // // // alert(fruits[2])


// // function greet(name) {
// // console.log("Hello",name);
// // }
// // greet("miki");
// // greet("abe");
// // greet("ake");
// // greet("lili");

// function happyBirthday(name,age){
//     console.log("happy birth day to you");
//     console.log("happy birth day to you");
//     console.log(`happy birth day to ${name}`);
//     console.log("happy birth day to you");
//     console.log(`you are ${age} years old`);
// }
// happyBirthday('michael',15)


// about function and loop..

// function remainder(number){
//    return number % 2;
// }

// function isEven (number){
//     if(remainder(number) == 0){
//       return(true)
//     }
//    else{
//       return(false)
//    }
// }

// function print(text){
//    console.log(text);
// }

// function getNumber(){
//    return [2,3,4,5,6,7,8,9,10];
// }

// const numbers = getNumber();

// for(let idx = 0; idx < numbers.length; idx++ ){
//    let evencheck = isEven(numbers[idx]);
//    console.log(idx, numbers[idx], evencheck);

//    if (evencheck) {
//       print("this is even number")
//    }

//    else{
//       print("this is odd number")
//    }
// }

// idx 
// let nums;
// let target;

// var twoSum = (number, target){

// }

//how leetcode work ..

// if((nums == [1,2,3,4]) && target == 5 && twoSum(nums, target) == [0, 3]){
//    return "Accepted"
// }else{
//    return "Wrong Answer"
// }

// const body = document.body
// body.style.backgroundColor = "gray"

// const title = document.createElement("h1")
// title.textContent = "Wellcome to STEM for kids Web Development Program"
// title.style.color = "purple"
// title.style.fontSize = "100px"
// body.append(title)

// const text = document.createElement("p")
// text.textContent = "This wesite is created by kids to practice javascript"
// text.style.fontSize = "25px"
// text.style.color = "skyblue"
// body.append(text)

// const links1 = document.createElement("a")
// links1.textContent = "🧩 Practice corner "
// links1.href = "Practice.html"
// links1.style.color = "orange"
// links1.style.fontSize = "20px"
// links1.style.textDecoration = "none"
// body.append(links1)

// const broke = document.createElement("br")
// body.append(broke)

// const links2 = document.createElement("a")
// links2.textContent = "📜 Classrom"
// links2.href = "class.html"
// links2.style.color = "orange"
// links2.style.fontSize = "20px"
// links2.style.textDecoration = "none"
// body.append(links2)

// const broke2 = document.createElement("br")
// body.append(broke2)

// const links3 = document.createElement("a")
// links3.textContent = "🏒 "
// links3.href = "Review.html"
// links3.style.color = "orange"
// links3.style.fontSize = "20px"
// links3.style.textDecoration = "none"
// body.append(links3)
// const broke3 = document.createElement("br")
// body.append(broke3)
let n = 5
if (n%2 == 0) {
    console.log("even")
}
else{
    console.log("odd")
}
