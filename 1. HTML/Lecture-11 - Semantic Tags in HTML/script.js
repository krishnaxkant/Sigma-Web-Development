
// Selecting the header element
let header = document.querySelector("header");

// Selecting all article elements
let articles = document.querySelectorAll("article");

// Printing selected elements in console
console.log(header);
console.log(articles);

// Checking how many articles are present
console.log("Total Articles:", articles.length);

// Selecting footer
let footer = document.querySelector("footer");

// Changing footer text
footer.addEventListener("click", function () {
    alert("You clicked the footer!");
});
