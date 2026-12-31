let a = 5;                      // => BLOCK VARIABLE
let b = 6;                      // => BLOCK VARIABLE
let c = "Krishna"               // => BLOCK VARIABLE


{
    console.log(a)              // => 5
}

a = a+1

{
    console.log(a)              // => 6
}

{
    let a = 66;
    console.log(a)              // => 66
}

console.log(a)                  // =>6


var e = 5;                      // => GLOBAL VARIABLE
let f = 6;                      // => BLOCK VARIABLE
let g = "Krishna"               // => BLOCK VARIABLE


{
    console.log(e)              // => 5
}

e = e+1

{
    console.log(e)              // => 6
}

{
    var e = 66;
    console.log(e)              // => 66
}

console.log(e)                  // => 66



// Always TRY to use "let" instead of "var", for typing variables.
// Yaa ham keh sakte h, ki kisi bhi particular block mai ( block means -> {} ), ham, variable ko "let" k saath he use kare...

// Simple Fanda, BAHAR "VAR" andar "LET"

let x = "Krishna Kant";
let y = 19;
let z = 3.55;
const p = true;
let q = undefined;
let r = null; 

console.log(x, y, z, p, q, r)                                              //Krishna Kant   19     3.55    true    undefined    null
console.log(typeof x, typeof y, typeof z, typeof p, typeof q, typeof r)    //    string   number  number  boolean  undefined   object

let o = {
    name : "Krishna Kant",
    "job code" : 5600                   //job code mai "" isliye lagaye hai, kyunki dono ke baach mai space h...
}

console.log(o)                          //{ name: 'Krishna Kant', 'job code': 5600 }
o.salary = "100crores"
console.log(o)                          //{ name: 'Krishna Kant', 'job code': 5600, salary: '100crores' }
o.salary = "500crores"
console.log(o)                          //{ name: 'Krishna Kant', 'job code': 5600, salary: '500crores' }