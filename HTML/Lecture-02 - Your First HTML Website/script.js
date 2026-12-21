
// Console mein message print karna
console.log("JavaScript is connected successfully!");

// HTML elements ko select karna
let btn = document.querySelector("#btn");
let message = document.querySelector("#message");

// Button par click event lagana
btn.addEventListener("click", function () {

    // Paragraph ka content change karna
    message.innerHTML = "Congratulations! JavaScript is working!";

    // Console mein message print karna
    console.log("Button was clicked!");

});
