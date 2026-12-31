// .map(); .filter(); .reduce()

let arr = [ 1, 13, 5, 7, 11 ]

// squaring of a array (using FOR-LOOP)
// let newArr = []
// for (let i = 0; i < arr.length; i++) {
//     const element = arr[i];
//     newArr.push(element**2)
// }
// console.log(newArr)      [ 1, 169, 25, 49, 121 ]

// .map()
// squaring of a array (using .map())
let newArr = arr.map((element, index, array) => {
    return element**2
})
console.log(newArr)         //[ 1, 169, 25, 49, 121 ]

//more short:
let otherArr = arr.map( element => element**2)
console.log(otherArr)       //[ 1, 169, 25, 49, 121 ]


// .filter()
const greaterThanSeven = (element, index, array) => {
    return element>7 ? true:false

    // if(element>7){
    //     return true
    // }
    // return false
}

console.log(arr.filter(greaterThanSeven))   // [ 11, 13 ]


// .reduce() -> Reduces an array to a single value; peheli 2 values ko combine krke 1 banayega, fir uss 1 ko agli se combine karega, aise krte krte task perform karega
// eg.,
const n = [ 1, 2, 3, 4, 5, 6 ]      

const multiply = (a,b) => {
    return a*b
}
console.log(n.reduce(multiply)) // 720; (1*2=2;   2*3=6;   6*4=24; 24*5=120; 120*6=720)
//                                       a*b=a -> a*b=a -> a*b=a -> a*b=a  ->  a*b=a


// Using array.from()   -> Used to create an array from anyother objects

console.log(Array.from("Kannu"))        // [ 'K', 'a', 'n', 'n', 'u' ]