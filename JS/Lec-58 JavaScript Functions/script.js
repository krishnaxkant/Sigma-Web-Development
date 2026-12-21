//FUNCTIONS
function nice(name) {
    console.log("Hey " + name + " you are nice!")
    console.log("Hey " + name + " you are good!")
    console.log("Hey " + name + " your T-Shirt is nice!")
    console.log("Hey " + name + " you course is good too!")
    console.log("")
}

nice("Krishna")
nice("Preeyaansh")

function sum(a, b) {
    console.log(a + b)
    console.log("")
}

sum(9, 10)
sum(100, 9)

{
    function sum(a, b) {
        return a + b            // return a+b => a+b ki value vapis sum(a, b) ko return krdi, as, result = sum(a, b), hence, vo value result mai store ho gyi h...
    }

    result1 = sum(3, 5)
    result2 = sum(7, 5)
    result3 = sum(3, 13)
    console.log("The sum of these numbers is: ", result1)
    console.log("The sum of these numbers is: ", result2)
    console.log("The sum of these numbers is: ", result3)
}
console.log("")
{
    function sum(a, b, c=3) {
        return a + b + c           // return a+b => a+b ki value vapis sum(a, b) ko return krdi, as, result = sum(a, b), hence, vo value result mai store ho gyi h...
    }

    result1 = sum(3, 5)     // By default, inme c = 3 add ho jaayega
    result2 = sum(7, 5)     // By default, inme c = 3 add ho jaayega
    result3 = sum(3, 13, 1)
    console.log("The sum of these numbers is: ", result1)
    console.log("The sum of these numbers is: ", result2)
    console.log("The sum of these numbers is: ", result3)
}
console.log("")
{
    function sum(a, b, c=3) {
        console.log(a, b, c)
        return a + b + c           // return a+b => a+b ki value vapis sum(a, b) ko return krdi, as, result = sum(a, b), hence, vo value result mai store ho gyi h...
    }

    result1 = sum(3)            // 3 undefined 3
    result2 = sum(7, 5)     
    result3 = sum(3, 13, 1)
    console.log("The sum of these numbers is: ", result1)       // The sum of these numbers is:  NaN (NaN: Not a Number)
    console.log("The sum of these numbers is: ", result2)
    console.log("The sum of these numbers is: ", result3)
}
console.log("")

// Arrow Function

const func1 = (x) => {
    console.log("I am an arrow function", x)
}

func1(34)
func1(66)
func1(84)

console.log("")

const kannu = (x) => {
    console.log("I am an arrow function", x)
}

kannu(34)
kannu(66)
kannu(84)

 