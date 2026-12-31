console.log("Hello I am conditional Tutorial")

let age = 17;
let grace = 2

if ((age+grace)>18){
    console.log("You can drive");
}

else{
    console.log("You can not drive");
}




age += grace
console.log(age)
console.log(age + grace)
console.log(age - grace)
console.log(age * grace)
console.log(age / grace)
console.log(age ** grace)
console.log(age % grace)




{
    let age = 18;

    if (age == 18){
        console.log("You Can Drive...")
    }

    else {
        console.log("Can't Drive")
    }
}




{
    let age = 28;

    if (age == 18){
        console.log("You Can Drive...")
    }

    else {
        console.log("Can't Drive")
    }
}




{
    let age = 518;

    if (age = 18){                                              // here, we use "=" instead of "=="
        console.log("You Can Drive...")
    }

    else {
        console.log("Can't Drive")
    }
}

// Now Check 1.png

{
    let age = 0;

    if (age == 18){
        console.log("You can Drive...")
    }
        
    else if (age == 0){
        console.log("Are you kidding?")
    }

    else if (age == 1){ 
        console.log("Are You again Kidding?")
    }

    else{
        console.log("You Cannot drive")
    }
}


{
    let age = 1;

    if (age == 18){
        console.log("You can Drive...")
    }
        
    else if (age == 0){
        console.log("Are you kidding?")
    }

    else if (age == 1){ 
        console.log("Are You again Kidding?")
    }

    else{
        console.log("You Cannot drive")
    }
}

// Ternary Operators

a = 6;
b = 8;

let c = a>b ? (a-b) : (b-a)
console.log(c)

/*

translates to:

if (a>b){
    let c = a-b;
}
else{
    let c = a-b
}

*/