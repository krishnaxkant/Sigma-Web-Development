let random = Math.random()                      // 0 ≤ random < 1  (Jo bhi number randomly generate hoga, uski value 0 se 1 ke beech mai aa sakti h, 0 bhi aa sakti hai, but 1 kabhi nhi aayegi...)
let a = prompt("Enter First Number: ")
let b = prompt("Enter operation: ")
let c = prompt("Enter Second Number: ")

let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "**",
}

if (random > 0.1){
    //perform correct calculations
    alert(`The result is ${eval(`${a} ${b} ${c}`)}`)    //eval  => evaluate   When we use it: let a = "9"; b = "1", Then console.log(a+b) = 91  but if we do console.log(eval(`${a} + ${b}`)) = 10
}

else{
    //perform wrong calculations
    b = obj[b]
    alert(`The result is ${eval(`${a} ${b} ${c}`)}`)
}