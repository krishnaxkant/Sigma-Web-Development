// First and Basic Approach

// let box = document.querySelectorAll(".boxes")
// let colors = ["red", "yellow", "green", "purple", "blue", "orange", "pink", "violet"]
// let random1 = Math.floor(Math.random()*8)
// let random2 = Math.floor(Math.random()*8)

// box.forEach(element => element.style.backgroundColor = `${colors[random1]}`)
// box.forEach(element => element.style.color = `${colors[random2]}`)


// 2nd Approach

let boxes = document.querySelector(".container").children

function getRandomColor(){
    let val1 = Math.floor(Math.random()*256)
    let val2 = Math.floor(Math.random()*256)
    let val3 = Math.floor(Math.random()*256)
    return `rgb(${val1}, ${val2}, ${val3})`
}
Array.from(boxes).forEach( element => {
    element.style.backgroundColor = getRandomColor()
    element.style.color = getRandomColor()
})


//Math for generating random number between a and b:
// a + r (b-a)      {r is random number between 0 and 1 (if r=0, we get a; if r=1, we get b; if r is between 0 and 1, we get numbers between a and b)}
console.log(Math.ceil(4.34))    //5
console.log(Math.ceil(9.14))    //10