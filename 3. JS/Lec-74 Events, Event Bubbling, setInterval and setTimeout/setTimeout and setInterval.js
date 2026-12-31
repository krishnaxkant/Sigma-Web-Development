document.querySelector(".child").addEventListener("click", (e) => {
    // e.stopPropagation()
    alert("Child Was Clicked")
})

document.querySelector(".childContainer").addEventListener("click", (e) => {
    // e.stopPropagation()
    alert("childContainer Was Clicked")
})

document.querySelector(".container").addEventListener("click", () => {
    alert("container Was Clicked")
})
/*According to above line of codes, if we click on ".child" wala box, we get 3 alerts back to back, i.e., 1) Child Was Clicked; 2) childContainer Was Clicked; 3) container Was Clicked..
 
if we click on ".childContainer" wala box, we get 2 alerts back to back, i.e., 1) childContainer Was Clicked; 2) container Was Clicked..
 
if we click on ".container" wala box, we get only one alert, i.e., container was clicked..
 
isi ko event bubbling kehete h...; to stop it we have to use "e.stopPropagation".*/

let child = document.querySelector(".child")
let childContainer = document.querySelector(".childContainer")
let Container = document.querySelector(".container")

function getRandomColor() {
    let val1 = Math.floor(Math.random() * 256)
    let val2 = Math.floor(Math.random() * 256)
    let val3 = Math.floor(Math.random() * 256)
    return `rgb(${val1}, ${val2}, ${val3})`
}

let a = setInterval(() => {
    child.style.backgroundColor = getRandomColor()
    child.style.color = getRandomColor()
    childContainer.style.backgroundColor = getRandomColor()
    Container.style.backgroundColor = getRandomColor()
}, 5)       //=> Har 5 milliseconds mai colors change hote rehete h

// clearInterval(a)     //=> Isko uncomment krne se setInterval waala function stop ho jaayega

/*let b = setTimeout(() => {
    child.style.backgroundColor = getRandomColor()
    child.style.color = getRandomColor()
    childContainer.style.backgroundColor = getRandomColor()
    Container.style.backgroundColor = getRandomColor()
}, 5000)*/  // 5 seconds mai color change hoga bass ek he baar

// clearTimeout(b) //=> is se timeout clear ho jaayega