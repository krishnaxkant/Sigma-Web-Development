// The Magical Sorting Hat: Imagine you are creating a magical sorting hat for a wizard school. Implement a JavaScript function that takes an array of student names and assigns them to one of the four houses (Gryffindor (length less than 6), Hufflepuff(length less than 8), Ravenclaw(length less than 12), or Slytherin(length greater than or equal to 12)) based on the length of their names.


let students = ["Krishna", "Preeyaansh", "Bhavya", "Aditya", "Ritik", "Ajit", "Harvi", "Shaurya", "Manthan", "Ashish", "Rudra", "Arnav", "Hariom", "Ayush", "Om", "Shriza"]

for (const student of students) {

    if (student.length < 6) {
        console.log(`${student} assigned in Gryffindor`)

    } else if (student.length < 8) {
        console.log(`${student} assigned in Hufflepuff`)

    } else if (student.length < 12) {
        console.log(`${student} assigned in Ravenclaw`)

    } else {
        console.log(`${student} assigned in Slytherin`)
    }
}


// The Double Trouble: You are tasked with writing a function that doubles each element in an array. However, there's a catch: if the array contains consecutive duplicate elements, only double one of them.

let numbers = [4, 7, 7, 2, 9, 9, 9, 5, 3, 3, 8, 1, 1, 6, 10, 10, 4, 12]
let newArr = []

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === numbers[i + 1]) {
        newArr.push(numbers[i] * 2)
        newArr.push(numbers[i])
        i++
    } else {
        newArr.push(numbers[i] * 2)
    }
}
console.log(numbers)
console.log(newArr)

// The Mirror Mirror: Imagine you have a string, and you need to create a new string that is a mirror image of the original. Write a function that appends the reversed version of the original string to itself.

const reverse = (str) => {
    let rev = ""
    for (let i = str.length - 1; i >= 0; i--) {
        rev += str[i]                       // process.stdout.write(char)
    }
    console.log(str + rev)
}

reverse("Krishna")

// The Password Validator: You are building a password validation feature. Create a function that checks if a given password meets the following criteria: at least 8 characters long, contains both uppercase and lowercase letters, and includes at least one digit

const isStrong = (str) => {
    if (str.length >= 8 && /[A-Z]/.test(str) && /[a-z]/.test(str) && /[1-9]/.test(str) && /[^A-Za-z0-9]/.test(str)) {
        // /[A-Z]/.test(str)    => Checks whether str contains Uppercase letters
        // /[a-z]/.test(str)    => Checks whether str contains Lowercase letters
        // /[1-9]/.test(str)    => Checks whether str contains Numbers
        // /[^A-Za-z0-9]/.test(str) => Checks whether str contains atleast 1 special char
        // /[@#$!]/.test(str) => Only selected special characters allowed
        // (str.match(/[^A-Za-z0-9]/g) || []).length === 1  => Only ONE special character allowed (exactly one);
        //  g → Saare special characters find karega.; 
        // .match() → Matching characters ka array return karega.; 
        // .length === 1 → Exactly one special character hona chahiye.
        console.log("Strong Hai!")
    } else {
        console.log("Not Strong :(")
    }
}
isStrong("Qwerty#123")

// The Sum Selector: You are working on a function that should sum all numbers in an array until it encounters a negative number. Write a function that performs this summation.

/*Sumof all positive elements in array*/
const add = (arr) => {
    let sum = 0
    for (let nums of arr) {
        if (nums >= 0) {
            sum += nums
        }
    }
    console.log(sum)
}
add([12, -5, 8, -14, 23, -9, 0, 17, -3, 6, -21, 11, 4, -8, 19])     // 100

/*sum until the negative number encounters*/
const addition = (arr) => {
    let sums = 0
    for (let numbers of arr) {
        if (numbers < 0) {
            break
        }
        sums += numbers
    }
    console.log(sums)
}
addition([12, -5, 8, -14, 23, -9, 0, 17, -3, 6, -21, 11, 4, -8, 19])    // 12


// The Vowel Counter: You need to create a function that counts the number of vowels in a given string. Consider both uppercase and lowercase vowels.

const countVowels = (str) => {
    let count = 0
    for (let char of str) {
        if (("aeiou").includes(char.toLowerCase())) {
            count++
        }
    }
    console.log(count)
}

countVowels("AEiou")    //5

// The Local Storage Manager: You are working on a note-taking app, and you want to implement a function named saveNoteToLocalStorage that takes a note object and saves it to the browser's local storage.


let save = document.querySelector(".button");
let text = document.querySelector(".note");
let output = document.querySelector(".output");

const saveNotetoLocalStorage = () => {

    let a = text.value;

    if (a.trim() !== "") {

        localStorage.setItem("note", a);
        showNote(a);

        alert("Your note is saved");

    } else {
        alert("Enter Your Note Please!");
    }
}

const showNote = (note) => {

    output.replaceChildren();

    output.append(`Your Note: ${note} `);

    let del = document.createElement("button");
    del.innerText = "Delete";

    output.append(del);

    del.addEventListener("click", () => {
        localStorage.removeItem("note");
        output.replaceChildren();
        text.value = "";
    });
}

// Click event
save.addEventListener("click", saveNotetoLocalStorage);

// Keyboard event
text.addEventListener("keydown", (evt) => {
    if (evt.key === "Enter") {
        saveNotetoLocalStorage();
    }
});

// Show previously saved note after refresh
let savedNote = localStorage.getItem("note");

if (savedNote) {
    showNote(savedNote);
}


// Async Array Mapping: Write an asynchronous function that takes an array of numbers and returns a new array of Promises where each number is multiplied by 2 after a delay of 500 milliseconds.


// The Asynchronous Shopper: Imagine you are building an online shopping application. Write an asynchronous function called placeOrder that simulates placing an order and returns a promise. The promise should resolve with an order confirmation message after a random delay.

// The Coffee Machine: In your coffee shop application, you need to simulate the process of brewing coffee asynchronously. Write an async function named brewCoffee that takes the type of coffee and returns a promise. The promise should resolve with a message indicating that the coffee is ready after a random delay.

// The Array Filterer: You are building a search feature for your e-commerce site. Write a function named filterProducts that takes an array of product objects and a filter criterion. The function should return a new array containing only the products that match the filter criterion.

// The Token Manager: You are developing a user authentication system, and you need to manage user authentication tokens. Implement a function named setAuthToken that takes an authentication token and sets it in localStorage with an expiration time.

// The Shopping Cart Totalizer: You are working on an e-commerce website, and you need to calculate the total cost of items in the shopping cart. Implement a function named calculateTotal that takes an array of products with prices and quantities and returns the total cost.

// The Window Scroller: You are developing a single-page application with a smooth scrolling effect. Implement a function named smoothScrollToTop that smoothly scrolls the window to the top when called.