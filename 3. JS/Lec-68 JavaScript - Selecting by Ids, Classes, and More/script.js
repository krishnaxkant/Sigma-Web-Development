let boxes = document.getElementsByClassName("box")

console.log(boxes)  /* HTMLCollection(5)
                        0: div.box
                        1: div.box
                        2: div.box
                        3: div.box
                        4: div.box
                        length: 5 */

// Now I want ki 3rd waale box ka background color "red" ho jaaye
boxes[2].style.backgroundColor = "red";

// but in Future agar hmne 3rd waale box se pehele ek aur box add krdiya, to fir uska backgroun color red ho jaayega..(is se bachne k liye we use ".getElementById0")
// eg. mujhe 2nd box ka background yellow karna hai, to mai 2nd box ko ek particular id dedunga...(let id="box2")

let box = document.getElementById("box2")
box.style.backgroundColor = "yellow";
// ab beshak se beech mai, mai kitne bhi boxes add kardu, jis box ki id "box2" hai, vo hamesha yellow rahega

document.querySelector(".boxes").style.backgroundColor = "pink" // jis bhi element pe sabse pehele .boxes class mil jaayegi, uska background color pink ho jaayega

// What If we want ki jin elements pr .boxes class hai unn sabka color blue ho jaaye?
// use ".querrySelectorAll" 

// document.querrySelectorAll(".boxes").style.backgroundColor = "blue"  //(wrong way, because "document.querrySelectorAll(".boxes")" returns the HTML collection, jisme saare vo elements aayenge jinme class boxes h)
console.log(document.querySelectorAll(".boxes"))

//Right way(use forEach loop)
document.querySelectorAll(".boxes").forEach( element => element.style.backgroundColor = "blue")

document.getElementsByTagName("div") // ruturns all the elements using div tag

let e = document.getElementsByTagName("div")
console.log(e)          /* 
                            0: div.container
                            1: div.box.boxes
                            2: div#box2.box.boxes
                            3: div.box.boxes
                            4: div.box.boxes
                            5: div.box.boxes
                            length: 6 */
        
                
// elem.matches(css) => to check if element matches the given css selector
e[4].matches(".boxes")  // true
e[3].matches("#box2")   // false

// elem.closest(css) => to look for the nearest ancestor that matches the given css selector. The element itself is also checked
// elem.contains(elem) => return true if element B is inside element A ( a descendant of element A) or when elemA == elemB