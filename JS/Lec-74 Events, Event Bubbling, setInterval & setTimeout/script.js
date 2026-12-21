let button = document.getElementById("btn")

button.addEventListener("dblclick", ()=>{
    document.querySelector(".box").innerHTML = "<b>Yaayy! You were clicked</b> Enjoy your click!"
})
button.addEventListener("contextmenu", ()=>{
    alert("Don't hack us by right click please :(")
})
document.addEventListener("keydown", (e)=>{
    console.log(e, e.key, e.keyCode)
})

//list of all events
// https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
// https://developer.mozilla.org/en-US/docs/Web/API/Event
