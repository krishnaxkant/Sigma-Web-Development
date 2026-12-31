/* JavaScript have Asynchronous Nature, JavaScrip linewise chale aisa necessary nahi h*/

console.log("Krishna is a Hacker")
console.log("Rohan is a Hecker")

setTimeout(() => {
    console.log("I am inside setTimeout")
}, 3000)

console.log("THE END!")
/* OUTPUT: Krishna is a Hacker
            Rohan is a Hecker
            THE END!
            I am inside setTimeout (after 3 seconds) */


//--------------------------------------------------------------------------------------------------------------------------------------

console.log("Krishna is a Hacker")
console.log("Rohan is a Hecker")

setTimeout(() => {
    console.log("I am inside setTimeout")
}, 0)

console.log("THE END!")
/* OUTPUT: Krishna is a Hacker
            Rohan is a Hecker
            THE END!
            I am inside setTimeout*/


//--------------------------------------------------------------------------------------------------------------------------------------

console.log("Krishna is a Hacker")
console.log("Rohan is a Hecker")

setTimeout(() => {
    console.log("I am inside setTimeout")
}, 0)

setTimeout(() => {
    console.log("I am inside setTimeout 2")
}, 0)

console.log("THE END!")
console.log("THE END!")
/* OUTPUT: Krishna is a Hacker
            Rohan is a Hecker
            THE END!
            I am inside setTimeout
            I am inside setTimeout 2*/


//--------------------------------------------------------------------------------------------------------------------------------------

//---------------------------------------------------CallBacks-------------------------------------------------------

const successcallback = (name) => {
    let div = document.createElement("div")
    div.innerHTML = `<b>Script Loaded</b> Successfully by ${name}`
    document.body.prepend(div)
    div.style.fontSize = "2rem"
}

const failcallback = (message) => {
    let div = document.createElement("div")
    div.innerHTML = message
    document.body.prepend(div)
    div.style.fontSize = "2rem"
}

const loadScript = (src, successcallback, failcallback) => {
    let script = document.createElement("script")
    script.src = src
    script.onload = () => successcallback("Krishna Kant")
    script.onerror = () => failcallback("Error loading script!")
    document.head.append(script)
}

loadScript("https://cdnjs.cloudflare.com/ajax/libs/axios/1.7.9/axios.min.js", successcallback, failcallback)

// EXPLANATION GIVEN BELOW...

/*
// CALLBACK FUNCTIONS + DYNAMIC SCRIPT LOADING

SUCCESS CALLBACK:
This function executes when the external JavaScript file has been successfully loaded.
const successcallback = (name) => {

    // Creating a new div element dynamically.

    let div = document.createElement("div")

    // Inserting HTML content using Template Literals.
    // ${name} dynamically inserts the name passed as an argument.

    div.innerHTML = `<b>Script Loaded</b> Successfully by ${name}`

    // Inserting the newly created div at the beginning of the body.

    document.body.prepend(div)

    // Changing the font size using JavaScript.

    div.style.fontSize = "2rem"
}
/
/ 

FAILURE CALLBACK:
This function executes when the external JavaScript file fails to load (for example, due to an invalid URL or network error).
const failcallback = (message) => {

    // Creating a new div element dynamically.
    
    let div = document.createElement("div")

    // Displaying the error message passed as an argument.
    
    div.innerHTML = message

    // Inserting the error message at the beginning of the body.
    
    document.body.prepend(div)

    // Changing the font size using JavaScript.
    
    div.style.fontSize = "2rem"
}


LOADSCRIPT FUNCTION:
Accepts three arguments:
1. src             -> URL of the external JavaScript fil
2. successcallback -> Function to execute when the script loads.
3. failcallback    -> Function to execute when the script fails.

const loadScript = (src, successcallback, failcallback) => {

    //Creating a new script element dynamically.
    let script = document.createElement("script")

    //Assigning the external JavaScript file URL to the script.
    script.src = src

    // ONLOAD EVENT:
    // Executes only after the external script has loaded successfully.
    // We pass "Krishna Kant" as an argument to successcallback.
    // () => creates a function that executes the callback later,
    // rather than executing it immediately.

    script.onload = () => successcallback("Krishna Kant")

    // ONERROR EVENT:
    // Executes if the external script fails to load.
    // We pass an error message to failcallback.

    script.onerror = () => failcallback("Error loading script!")

    // Appending the script element to the document's head.
    // This initiates the browser's request to load the external script.

    document.head.append(script)
}


FUNCTION CALL:
Passing three arguments to loadScript():
1. External JavaScript file URL.
2. Success callback function.
3. Failure callback function.

// The browser loads the script asynchronously.
// Once loading finishes, the appropriate callback executes.

loadScript(
    "https://cdnjs.cloudflare.com/ajax/libs/axios/1.7.9/axios.min.js",
    successcallback,
    failcallback
) 
*/

//------------------------------------------------CallBack Hell----------------------------------------------------------

const callbacksuccess = (name) => {
    let div = document.createElement("div")
    div.innerHTML = `<b>Script Loaded</b> Successfully by ${name}`
    document.body.prepend(div)
    div.style.fontSize = "2rem"
}

const callbackfail = (message) => {
    let div = document.createElement("div")
    div.innerHTML = message
    document.body.prepend(div)
    div.style.fontSize = "2rem"
}

const Scriptload = (src, successcallback, failcallback) => {
    let script = document.createElement("script")
    script.src = src

    script.onload = () => successcallback()
    script.onerror = () => failcallback("Error loading script!")

    document.head.append(script)
}


// CALLBACK HELL

Scriptload("https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js",
    () => {
        callbacksuccess("jQuery")

        Scriptload("https://cdnjs.cloudflare.com/ajax/libs/axios/1.7.9/axios.min.js",
            () => {
                callbacksuccess("Axios")

                Scriptload("https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.21/lodash.min.js",
                    () => {
                        callbacksuccess("Lodash")

                        Scriptload("https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.30.1/moment.min.js",
                            () => {
                                callbacksuccess("Moment.js")
                            },
                            callbackfail
                        )
                    },
                    callbackfail
                )
            },
            callbackfail
        )
    },
    callbackfail
)

// =====================================================
// CALLBACK HELL (PYRAMID OF DOOM)
// =====================================================

// Our objective:
// Load four external JavaScript libraries ONE AFTER ANOTHER.
//
// 1. First load jQuery.
// 2. After jQuery loads successfully, load Axios.
// 3. After Axios loads successfully, load Lodash.
// 4. After Lodash loads successfully, load Moment.js.
//
// Each subsequent loadScript() is placed inside the
// previous script's success callback.

// This creates deeply nested callback functions.


// STEP 1: Loading jQuery.
loadScript("https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js",

    // SUCCESS CALLBACK OF JQUERY:
    () => {

        successcallback("jQuery")

        // STEP 2: jQuery loaded successfully.
        // Now we can start loading Axios.
        loadScript("https://cdnjs.cloudflare.com/ajax/libs/axios/1.7.9/axios.min.js",

            // SUCCESS CALLBACK OF AXIOS:
            () => {

                successcallback("Axios")

                // STEP 3: Axios loaded successfully.
                // Now we can start loading Lodash.
                loadScript("https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.21/lodash.min.js",

                    // SUCCESS CALLBACK OF LODASH:
                    () => {

                        successcallback("Lodash")

                        // STEP 4: Lodash loaded successfully.
                        // Now we can start loading Moment.js.
                        loadScript("https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.30.1/moment.min.js",

                            // SUCCESS CALLBACK OF MOMENT.JS:
                            () => {

                                successcallback("Moment.js")

                                // All four scripts have loaded successfully!
                            },

                            // FAILURE CALLBACK OF MOMENT.JS:
                            // Executes if Moment.js fails to load.
                            failcallback
                        )
                    },

                    // FAILURE CALLBACK OF LODASH:
                    // Executes if Lodash fails to load.
                    failcallback
                )
            },

            // FAILURE CALLBACK OF AXIOS:
            // Executes if Axios fails to load.
            failcallback
        )
    },

    // FAILURE CALLBACK OF JQUERY:
    // Executes if jQuery fails to load.
    failcallback
)


// WHY IS THIS CALLED CALLBACK HELL?

// The structure looks like this:

// loadScript(url1, () => {

//     loadScript(url2, () => {

//         loadScript(url3, () => {

//             loadScript(url4, () => {

//                 // More operations...

//             }, failcallback)

//         }, failcallback)

//     }, failcallback)

// }, failcallback)

// Notice how every new callback is nested inside
// the previous callback.
//
// This creates a pyramid-like structure.
//
// MAJOR PROBLEMS:
//
// 1. Readability:
//    Deeply nested callbacks make code difficult to read.
//
// 2. Maintainability:
//    Modifying or adding operations becomes complicated.
//
// 3. Error Handling:
//    Managing failures at multiple nesting levels becomes messy.
//
// This deeply nested structure is known as:
// CALLBACK HELL or PYRAMID OF DOOM.