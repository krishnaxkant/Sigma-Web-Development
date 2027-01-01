
const express = require('express')
const app = express()
const port = 3000


// =====================================================
// 1. GET REQUEST - app.get()
// =====================================================

// app.get() ka use server par GET request handle karne
// ke liye hota hai.
//
// GET request generally tab use hoti hai jab client ko
// server se koi information ya resource chahiye.
//
// Syntax:
// app.get(URL, callback function)
//
// '/' = Root endpoint (homepage)
// req = Client ki request ki information
// res = Client ko response bhejne ke liye object

app.get('/', (req, res) => {
    res.send("Hello World!!")
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})


// =====================================================
// 2. POST REQUEST - app.post()
// =====================================================

// app.post() ka use POST requests handle karne ke liye hota hai.
//
// POST request generally tab use hoti hai jab client
// server ko data submit ya send karna chahta hai.
//
// Examples:
// - User registration
// - Login form submission
// - Contact form submission
// - Creating a new account
// - Sending product details to the server
//
// IMPORTANT:
// app.post() khud se data send nahi karta.
// Ye server par aane wali POST request ko handle karta hai.
//
// Client fetch() ki help se POST request bhej sakta hai.

app.post('/', (req, res) => {
    res.send("Hello World Post")
    console.log("Hey! It's a POST Request")
})


// =====================================================
// 3. DIFFERENCE BETWEEN GET AND POST
// =====================================================

// GET:
// - Generally server se data retrieve karne ke liye.
// - Data commonly URL/query parameters mein pass hota hai.
// - Browser address bar normally GET request bhejta hai.
//
// POST:
// - Generally server ko data submit karne ke liye.
// - Data commonly request body mein bheja jata hai.
// - fetch() se POST request bhej sakte hain.
//
// IMPORTANT:
// POST automatically secure nahi hota.
// HTTPS aur proper validation/security bhi zaroori hai.


// =====================================================
// 4. EXPRESS STATIC MIDDLEWARE
// =====================================================

// express.static('public') public folder ke andar
// available files ko browser se access karne deta hai.
//
// Example folder structure:
//
// Project/
//    index.js
//    public/
//       myPage.html
//
// Browser URL:
// http://localhost:3000/myPage.html
//
// Express automatically public folder mein
// myPage.html search karke serve karega.

app.use(express.static('public'))


// =====================================================
// 5. HOW FETCH() AND POST REQUEST WORK TOGETHER
// =====================================================

// Maan lo myPage.html ke andar ye JavaScript hai:
//
// async function testPost() {
//     let a = await fetch('/', {
//         method: "POST"
//     })
//
//     let b = await a.text()
//     console.log(b)
// }
//
// testPost()
//
// STEP-BY-STEP EXPLANATION:
//
// 1. testPost() naam ka asynchronous function banaya.
//
// 2. fetch('/') server ke '/' endpoint par request bhejta hai.
//
// 3. method: "POST" batata hai ki POST request bhejni hai.
//
// 4. await fetch() server ke response ka wait karta hai.
//    Response object variable 'a' mein store hota hai.
//
// 5. a.text() response body ko text mein convert karta hai.
//
// 6. Converted text variable 'b' mein store hota hai.
//
// 7. console.log(b) browser console mein response print karta hai.
//
// OUTPUT:
// Hello World Post
//
// COMPLETE FLOW:
// HTML -> fetch() -> POST Request -> Express Route
// Express Route -> res.send() -> Response -> Browser Console


// =====================================================
// 6. ROUTE MATCHING - URL + HTTP METHOD
// =====================================================

// Express route execute hone ke liye HTTP method
// aur URL dono match hone chahiye.
//
// Example:
//
// app.get('/home', ...)
// GET /home  = MATCH
// POST /home = NO MATCH
//
// app.post('/home', ...)
// POST /home = MATCH
// GET /home  = NO MATCH
//
// IMPORTANT:
//
// Browser address bar mein URL enter karne par
// normally GET request send hoti hai.
//
// fetch('/home', { method: "POST" })
// POST request send karta hai.
//
// Isliye:
// app.post('/home') ko address bar se directly
// open karne par Cannot GET /home mil sakta hai.
//
// Aur:
// app.get('/home') ko POST request bhejne par
// Cannot POST /home mil sakta hai.


// =====================================================
// 7. ROUTE CHAINING
// =====================================================

// Express mein ek hi route path ke liye
// multiple HTTP methods chain kar sakte hain.
//
// app.route() iska ek readable way hai.
//
// Example:

app.route('/test')
    .get((req, res) => {
        res.send("Hello World GET")
    })
    .post((req, res) => {
        res.send("Hello World POST")
        console.log("Hey! It's a POST Request")
    })

// NOTE:
// GET aur POST dono '/test' endpoint par kaam karenge,
// lekin apne respective HTTP method ke according.


// =====================================================
// 8. SERVING HTML FILES - res.sendFile()
// =====================================================

// res.sendFile() ka use server se kisi HTML file
// ko browser mein send karne ke liye hota hai.
//
// Example folder structure:
//
// Project/
//    index.js
//    templates/
//       index.html
//
// __dirname = Current JavaScript file ke folder ka
// absolute path.
//
// root: __dirname batata hai ki file ka path
// current project directory se resolve karna hai.
//
// 'templates/index.html' = HTML file ka relative path.

app.get('/index', (req, res) => {
    console.log("Hey! This is Index")

    res.sendFile('templates/index.html', {
        root: __dirname
    })
})

// Browser URL:
// http://localhost:3000/index
//
// Browser ko templates/index.html file receive hogi.
//
// IMPORTANT:
// '/index' route URL hai.
// 'templates/index.html' actual file ka path hai.
//
// Dono same cheez nahi hain.


// =====================================================
// 9. SENDING JSON DATA - res.json()
// =====================================================

// res.json() ka use client ko JSON response send
// karne ke liye hota hai.
//
// JSON = JavaScript Object Notation.
//
// APIs generally JSON format mein data return karti hain.
//
// res.json() automatically appropriate JSON
// Content-Type header bhi set karta hai.

app.get('/api', (req, res) => {

    res.json({
        "a": 1,
        "b": 2,
        "c": 3,
        "d": 4,
        "name": ["Harry", "Jerry"]
    })

})

// Browser URL:
// http://localhost:3000/api
//
// Browser mein JSON response dikhega.
//
// OUTPUT:
//
// {
//   "a": 1,
//   "b": 2,
//   "c": 3,
//   "d": 4,
//   "name": ["Harry", "Jerry"]
// }


// =====================================================
// 10. IMPORTANT EXPRESS METHODS - QUICK REVISION
// =====================================================

// app.get()      -> GET request handle karta hai.
// app.post()     -> POST request handle karta hai.
// app.use()      -> Middleware register karta hai.
// express.static() -> Static files serve karta hai.
// res.send()     -> Response send karta hai.
// res.json()     -> JSON response send karta hai.
// res.sendFile() -> File client ko send karta hai.
// fetch()        -> Client se HTTP request bhejta hai.
// req            -> Incoming request ki information.
// res            -> Outgoing response handle karta hai.


// =====================================================
// GOLDEN RULES
// =====================================================

// 1. fetch() request bhejta hai, Express handle karta hai.
//
// 2. res.send() aur res.json() server se response bhejte hain.
//
// 3. URL + HTTP Method = Route matching.
//
// 4. Browser address bar normally GET request bhejta hai.
//
// 5. app.post() automatically execute nahi hota;
//    client ko POST request bhejni padti hai.
//
// 6. res.sendFile() file send karta hai,
//    jabki res.send() response content send karta hai.
//
// 7. res.json() structured JSON response send karta hai.

//==========================================================
// ROUTES
//==========================================================

const blog = require('./routes/blog')
app.use('/blog', blog)     // (iska matlab, /blog se start hone waale end point ko, "blog.js" waali file handle karegi)

const shop = require('.routes/shop')
app.use('/shop', shop)     // (iska matlab, /shop se start hone waale end point ko, "shop.js" waali file handle karegi)