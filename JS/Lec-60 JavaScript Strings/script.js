// STRINGS

console.log("This is a Tutorial on strings...")
let a = "Krishna Kant";
console.log(a[0]);      // K
console.log(a[1]);      // r
console.log(a[2]);      // i
console.log(a[3]);      // s
console.log(a[4]);      // h
console.log(a[5]);      // n
console.log(a[6]);      // a
console.log(a[7]);      // 
console.log(a[8]);      // K
console.log(a[9]);      // a
console.log(a[10]);     // n
console.log(a[11]);     // t
console.log(a[12]);     // UNDEFINED

console.log(a.length)   // 12

let name = "Krishna Kant"
let friend = "Rohan"

console.log("His name is " + name + " and his friend's name is " + friend)        //His name is Krishna Kant and his friend's name is Rohan
// Another and Most convenient way is:-
console.log(`His name is ${name} and his friend's name is ${friend}`)       //His name is Krishna Kant and his friend's name is Rohan


{
    // let b = "He is Krishna"s Friend"     => INVALID

    // LET b = "He is Krishna/"s Friend"    => VALID (/")   OUTPUT: He is Krishna"s Friend
    // We can also use backtick(`). Eg. `He is Krishna"s Friend`    => OUTPUT: He is Krishna"s Friend
}

{
    let b = "Kannu"
    console.log(b.toUpperCase())    //KANNU     
    console.log(b.toLowerCase())    //kannu    
    console.log(b.length)           //5  
    console.log(b.slice(1,4))       //ann
    console.log(b.slice(1))         //annu 
}

{
    let b = "ShivamSh"
    console.log(b.replace("Sh", 77))        //77ivamSh      pehele waale Sh ko replace karega(First Occurance Waale ko)
}

{
    let b = "Shivamsh"
    console.log(b.replace("sh", 77))        //Shivam77
}

{
    let b = "kannu"
    console.log(b.concat(a))                           //kannuKrishna Kant
    console.log(a.concat(b))                           //Krishna Kantkannu
    console.log(a.concat(" is a CG's Student"))        //Krishna Kant is a CG's Student
    console.log(a.concat(" ",b))                       //Krishna Kant kannu

    // Strings in JS are immutable..., for example, upar hmne b = "kannu" ke saath bahot saare words, sentences jode the, but if we again do console.log(b), we again get Kannu..., Nothing will get change :)

    console.log(b)      //Kannu
}

{
    a = "Rohan"

    console.log(a.charAt(0))              //charAt => character at        output => 'R'
    console.log(a.charAt(110))            //charAt => character at        output => ''

    console.log(a.indexOf("Ro"))          //0
    console.log(a.indexOf("ha"))          //2
    console.log(a.indexOf("zz"))          //-1

    console.log(a.startsWith("Ro"))       //true
    console.log(a.startsWith("an"))       //false

    console.log(a.endsWith("an"))         //true
}



