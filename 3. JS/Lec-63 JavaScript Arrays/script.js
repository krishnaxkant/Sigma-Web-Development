//Arrays

let arr = [1, 2, 4, 5, 7]
// Index   0, 1, 2, 3, 4

console.log(arr)            //[ 1, 2, 4, 5, 7 ]
console.log(arr.length)     //5
console.log(arr[0])         //1
console.log(arr[1])         //2
console.log(arr[2])         //4
console.log(arr[3])         //5
console.log(arr[4])         //7

arr[0] = 0                  // Arrays are mutable
console.log(arr)            //[ 0, 2, 4, 5, 7 ]
console.log(typeof arr)     //object

let b = arr.toString()      // Converts Array to String
console.log(b)              // 0,2,4,5,7

let c = arr.join(" and ")   // Replaces , with " and "
console.log(c)              // 0 and 2 and 4 and 5 and 7

console.log(arr.pop())      // Removes element from the END i.e., 7
console.log(arr)            // [ 0, 2, 4, 5 ]

arr.push(100)               // Pushes the Given element at the end of the string
console.log(arr)            // [ 0, 2, 4, 5, 100 ]

console.log(arr.shift())    // Removes the First element of the array i.e., 0
console.log(arr)            // [ 2, 4, 5, 100 ]

arr.unshift(0)              // adds the given element at the beginnig of the array
console.log(arr)            // [ 0, 2, 4, 5, 100 ]

delete arr[4]               // deletes the element fron 4th index
console.log(arr)            // [ 0, 2, 4, 5, <1 empty item> ]
console.log(arr[4])         // undefined (yaani array mai memory to allocate ki gyi hai but waha pe value nahi h)
console.log(arr.length)     // 5 (Array ki length change nahi hogi, becuse deleted element ki space abhi bhi array mai allocated hai)

let a1 = [1,2,3]
let a2 = [4,5,6]
let a3 = [7,8,9]

let a4 = a1.concat(a2, a3)  // a1 ke andar a2 aur a3 ko Jod dega AUR NEW ARRAY RETURN karega, a1 ko change nahi karega.
console.log(a4)             // [ 1, 2, 3, 4, 5, 6, 7, 8, 9 ]
console.log(a1)             // [ 1, 2, 3 ]

let array = ["e","c","f","a","d","b"]
array.sort()                // used to sort an array alphabetically; .sort() odifies the original array
console.log(array)          // [ 'a', 'b', 'c', 'd', 'e', 'f' ]


let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let num1 = num.splice(2, 7) // 2nd index se lekr 7 elements ko nikaal lega existing array mai se.
                            // [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ]
                            //        [2]  
                            //         1  2  3  4  5  6  7

console.log(num1)           // [ 3, 4, 5, 6, 7, 8, 9 ]
console.log(num)            // [ 1, 2, 10 ]

num.splice(0,2,10,20,30)    // means: 0th index se 2 values ko remove karke 10, 20, 30 daaldo
console.log(num)            // [ 10, 20, 30, 10 ]

console.log(num.splice(0,2,10,20,30))       // [ 10, 20 ]
                                            // because [ 10, 20, 30, 10 ]
                                            //           [0]
                                            //            1   2 => removes 10 and 20 


let number = [ 1, 2, 3, 4, 5 ]
let number1 = number.slice(2)           // 2nd index se lekr end tak ke saare elements ka ek new array bana dega
console.log(number1)                    // [ 3, 4, 5 ]

let number2 = number.slice(1, 3)        // 1st index se lekr 3rd index se pehele ke elements ka new array bana deta h
console.log(number2)                    // [ 2, 3 ]

let collection = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ]
collection.reverse()                    // reverse the original array
console.log(collection)                 // [ 10, 9, 8, 7, 6, 5, 4, 3, 2, 1 ]


// Looping Through Arrays


let a = [ 1, 93, 5, 6, 88 ]

// for (let i=0; i<a.length; i++){
//     console.log(a[i])                => 1
// }                                       93
//                                         5
//                                         6
//                                         88

a.forEach((value, index, array) => {
    console.log(value, index, array)  //=> 1  0 [ 1, 93, 5, 6, 88 ]
})                                    //   93 1 [ 1, 93, 5, 6, 88 ]
                                      //   5  2 [ 1, 93, 5, 6, 88 ]
                                      //   6  3 [ 1, 93, 5, 6, 88 ]
                                      //   88 4 [ 1, 93, 5, 6, 88 ]


let obj = {
    a: 1,
    b: 2,
    c: 3
}

for (const key in obj){
    console.log(key, obj[key])
}
//output: a 1
//        b 2
//        c 3


for (const key in obj){
    if (Object.hasOwnProperty.call(obj, key)){
        console.log(key, obj[key])
    }
}
//output: a 1
//        b 2
//        c 3

// what is the use of "Object.hasOwnProperty.call()"?
// kabhi kabhi kuchh built-in objects hote hai, unme kuchh kuchh properties aisi hoti h, jo uss object ki apni properties nahi hoti, balki usme added properties hoti hai, to vo properties neglect krne k liye(keval relevant properties lene k liye) "Object.hasOwnProperty.call()" ka use karte h...

let object = [ 1, 2, 3, 4, 5 ]
for (const element of object) {
    console.log(element)
}
//output:
// 1
// 2
// 3
// 4
// 5

// continued in mfr.js
