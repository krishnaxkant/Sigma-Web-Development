let box = document.querySelector(".box")
console.log(box)            //<div class="box">Hey! I am a box</div>

box.innerHTML       // `Hey! I am a box`

let cont = document.querySelector(".container")
cont.innerHTML      // `\n      <div class="box">Hey! I am a box</div>\n`

box.innerText       // `Hey! I am a box`
cont.innerText      // `Hey! I am a box`

cont.outerHTML      // '<div class="container">\n        <div class="box">Hey! I am a box</div>\n    </div>'
cont.tagName        // `DIV`
cont.nodeName       // `DIV`
// "tagName" sirf element k liye applicable hota but "nodeName" kisi bhi tarah k node(eg., comments) k liye applicable hota h

cont.textContent    // '\n        Hey! I am a box\n    ' (Provides only text inside an element)
cont.hidden         // false   (Verifies whether cont is hidden or not)
// cont.hidden = true  // cont ko hide kr dega agar cont.hidden false hai(hide nahi h)

document.querySelector(".box").innerHTML = "Hey! I am Krishna" // jis element mai SABSE PEHLI CLASS BOX HAI, USKA inner HTML change ho jaayega
document.querySelector(".box").hasAttribute("style")    //true  (verifies whether box class waale element k andar "style" attribute h?)
document.querySelector(".box").getAttribute("style")    // `display: flex;` (dikhaayega ki style ka konsa attribute h)
document.querySelector(".box").setAttribute("style", "display: inline")     // changes "display: flex" to "display: inline"
document.querySelector(".box").attributes   //NamedNodeMap {0: class, 1: style, class: class, style: style, length: 2}(shows all attributes .box class element have.)
document.querySelector(".box").removeAttribute("style") // style attribute ko remove kr dega

document.designMode = "on"  // isko console mai likhne k baad hum kisi bhi website ko edit kr sakte hai
document.querySelector(".box").dataset      // DOMStringMap {createdby: 'Krishna Kant', concepyby: 'Kannu'}

let div = document.createElement("div");            // ek "div" element banayega
div.innerHTML = "I have been inserted <b>through .append() method</b>"
div.setAttribute("class", "created")                // div k andar created naam ki class banayega
document.querySelector(".container").append(div)    // .container class waale element k end mai iss div ko daaldega
/* agar ".before" ko use karte to .container k pehele daal deta created div ko; agar ".after" ko use karte to .container k baad mai daaldeta created div ko; agar ".prepend" ko use karte to .container k andar sabse starting mai daaldeta created div ko*/


// insertAdjacentHTML; insertAdjacentText; insertAdjacentElement
document.querySelector(".container").insertAdjacentHTML("afterbegin", "<b>I am under the water. Please help me, here too much raining...iuuuoooo</b>")      // .container class waale element k beginning k baad he given HTML ko add krdega
// some more are: 1) after beginning  2) before beginning  3) before end  4) after end

document.querySelector(".box").remove   // vo element remove ho jaayega jiski pehli class .box hai

document.querySelector(".container").classList      // DOMTokenList ['container', value: 'container']
document.querySelector(".container").className      // 'container'

document.querySelector(".container").classList.add("kannu")         // .container class waale element mai "kannu" name ki class bhi add ho jaayegi
document.querySelector(".container").classList.remove("kannu")     // .container class waale element mai "kannu" name ki class remove ho jaayegi
document.querySelector(".container").classList.toggle("red") 
// agar .container class waale element mai pehle se "red" class hai, toh usse remove kar dega;
// aur agar "red" class nahi hai, toh usse add kar dega.
// Basically, class ko add aur remove karne ke beech toggle karta hai.