let a = prompt("Enter 1st Number: ")
let b = prompt("Enter 2st Number: ")
// ab aisa bhi ho sakta h, ki koi number ki jagah kuchh aur value dede.....; for this we use throw error
if(isNaN(a) || isNaN(b) || a == "" || b == ""){
    throw SyntaxError("Please Enter Numbers only")
}
let sum1 = a+b
console.log(`a+b is ${sum1}`)    // here, if a=9; b=9, then a+b is 99

sum2 = parseInt(a)+parseInt(b)
console.log(`a+b is ${sum2}`)   // here, if a=9; b=9, then a+b is 18

// console.log(sum2*x) //script.js:13 Uncaught ReferenceError: x is not defined, ye error JavaScript ne diya hai, to not have this error, we use error Handling(try-catch)

try{
    console.log(sum2*x)
} catch(err){
    console.log(err)    // "script is not defined" likha aayega but in error form
}

// Why we use finally() clause??
function main(){
    let x = 1
    try{
        console.log(sum2*x)
        return true
    }catch(err){
        console.log(err)
        return false
    }
    finally{
        console.log("files are being closed and Database is also being closed")
    }
    console.log("files are being closed and Database is also being closed")
}
main()

// explanation: basically return ka use krne pr neeche waala code execute nahi hota h, but agar hum uss code ko finally clause mai daalte hai, to return lagane k baad bhi vo run ho jata hai!!!