async function sleep() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}

/* let a = await sleep()
console.log(a)          //Uncaught SyntaxError: await is only valid in async functions and the top level bodies of modules
let b = await sleep()
console.log(b)   */       //Uncaught SyntaxError: await is only valid in async functions and the top level bodies of modules

// IIFE => ek function banao aur use immediately invoke krdo
(async function main() {
    let a = await sleep()
    console.log(a)
    let b = await sleep()
    console.log(b)
})();

(async function descructing() {
    let [x, y] = [1, 2]
    console.log(x, y)       //1 2

    let [a, b, rest] = [1, 4, 2, 6, 3, 6]
    console.log(a, b, rest)   //1 4 2

    let [u, v, ...Rest] = [1, 4, 2, 6, 3, 6]
    console.log(u, v, ...Rest)    //1 4 2 6 3 6
    console.log(u, v, Rest)       //1 4 >(4) [2, 6, 3, 6]

    {
        let obj = {
            a: 1,
            b: 2,
            c: 3
        }
        let { a, b } = obj
        console.log(a, b)       //1 2
    }
})();

let sum = (a, b, c) =>{
    return a+b+c
}
let arr = [1, 4, 6]
console.log(sum(arr[0], arr[1], arr[2]))    //11
console.log(sum(...arr))                    //11


// hoisting 
{
    console.log(a)      // undefined
    var a = 10

    //above code behaves like...
    var a
    console.log(a) 
    var a = 10
}

console.log(f)      //script.js:56 Uncaught ReferenceError: Cannot access 'f' before initialization
let f = 10


hello()
function hello(){
    console.log("hello")
}

hi()                    //script.js:67 Uncaught ReferenceError: Cannot access 'hi' before initialization
const hi = () =>{
    console.log("Hi")
}

bye()                      //script.js:72 Uncaught ReferenceError: Cannot access 'bye' before initialization
let bye = () =>{
    console.log("bye")
}