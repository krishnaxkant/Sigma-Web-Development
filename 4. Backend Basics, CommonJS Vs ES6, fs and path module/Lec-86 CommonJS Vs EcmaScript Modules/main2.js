import {a, b, c, d, e} from "./main1.js"

console.log(a, b, c, d, e)          //1 2 3 4 5

import krishna from "./main1.js"
console.log(krishna)                //{ x: 5, y: 7 }    //export default waale component ko hum kisi bhi name se import kr sakte hai..



// in package.json; if "type": "commonJS"

// const a = require("./main1.js")
// console.log(a)



// Jab Node.js mein "type": "commonjs" hota hai, toh Node.js internally har CommonJS module ko ek wrapper function ke andar execute karta hai.

// function(exports, require, module, __dirname, __filename){
    
    // Module code actually lives here

// }
// console.log(__dirname, __filename)