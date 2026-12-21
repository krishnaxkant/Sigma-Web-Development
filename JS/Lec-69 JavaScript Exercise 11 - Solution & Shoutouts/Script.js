// Write a programme to calculate factorial of a number number using REDUCE and using FOR LOOPS


// Using .reduce()
let num = 6;
let numArr = []

while(num >= 1){
    numArr.push(num)
    num--
}

const factorial = (a, b) => {
    return a*b
}
let fact = numArr.reduce(factorial)
console.log(fact)


// using FOR LOOP
{
    let num = 6
    let fact = 1

    for (let i = 1; i <= num; i++) {
        const element = i;
        fact = fact*element
    }

    console.log(fact)
}


// using .from()
function factor(number){
    let arr = Array.from(Array(number+1).keys())
    let c = arr.slice(1,).reduce((a, b) => a*b)
    console.log(c)
}
factor(6)