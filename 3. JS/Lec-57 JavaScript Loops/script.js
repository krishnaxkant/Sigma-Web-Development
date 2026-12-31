// LOOPS
console.log("I am a tutorial on Loops")
let a = 1;
// console.log(a)
// console.log(a+1)
// console.log(a+2)

// for (let index = 0; index < array.length; index++) {     //------------|
//            |
//     const element = array[index];                        //            | "FOR" Loop
//            |
// }                                                        //------------|
// abhi hamm arrays k related baat nhi kr rhe h, so that:

for (let i = 0; i < 100; i++) {

    console.log(a + i);

}

let obj = {
    name: "Harry",
    role: "Programmer",
    company: "CodeWithHarry AI"
}

// for (const key in object) {                          //------------|
//     if (!Object.hasOwn(object, key)) continue;       //            |
//            |
//     const element = object[key];                     //            | "FOR-IN" Loop
//            |
//            |
// }                                                    //------------|

for (const key in obj) {
    const element = obj[key];       // To also get elements from the object, no need to write "const element = obj[key];", if only want keys
    console.log(key, element)
}
console.log("")
for (const key in obj) {
    console.log(key)
}
console.log("")
for (const key in obj) {
    const element = obj[key];       // To also get elements from the object
    console.log(element)
}

// for (const element of object) {      //--------|
//        | "FOR-OF" Loop
// }                                    //--------|
console.log("")
for (const c of "Krishna Kant") {
    console.log(c)
}


// while (condition) {          //--------|
//        | "WHILE" Loop
// }                            //--------|
console.log("")
{
    let i = 0;
    while (i < 6) {
        console.log(i)
        i++
    }
}

// {
//     let i = 0; 
//     while (i<6) {
//         console.log(i)       infinite loop
//     }
// }

// do {-------------------------------|
//                                    | "DO-WHILE" Loop
// } while (condition);---------------|
console.log("")
let i = 10;
do {
    console.log(i)
    i++
} while (i < 6);