// further reading: https://nodejs.org/en/learn/getting-started/introduction-to-nodejs

console.log("Hello World")


//slugify ek JavaScript package hai jo normal text ko URL-friendly format (slug) mein convert karta hai.
var slugify = require('slugify')

let a = slugify('some string')  //some-string
console.log(a)

// if you prefer something other than '-' as separator
const b = slugify('some string', '_')
console.log(b)  //some_string

const c = slugify('some st&&*(^%$$^^&ring', '-')
console.log(c)  //some-standand*(percentdollardollarandring         //Special characters ko slugify apne rules ke according handle karta hai.

//Real-world example

//Maan le tu apne Y.K. Classes website par courses ke pages bana raha hai.

{
    const slugify = require('slugify');

    let courseName = "Complete JavaScript Course";

    let slug = slugify(courseName, {
        lower: true
    });

    console.log(slug);      //complete-javascript-course


    //Ab tu is slug ko URL mein use kar sakta hai:
    //ykclasses.in/courses/complete-javascript-course
}

// Iska use kahan hota hai?
// - Blog titles ko URL mein convert karne ke liye.
// - E-commerce product URLs banane ke liye.
// - Course URLs generate karne ke liye.
// - SEO-friendly URLs create karne ke liye.

//slugify() = Normal text → Clean, URL-friendly text.


// comands I used in my terminal

// npm init

// This utility will walk you through creating a package.json file.
// It only covers the most common items, and tries to guess sensible defaults.

// See `npm help init` for definitive documentation on these fields and exactly what they do.

// Use `npm install <pkg>` afterwards to install a package and save it as a dependency in the package.json file.

// Press ^C at any time to quit.
// package name: (lec-85-backend,-node.js-and-npm) spotify
// version: (1.0.0) 
// description: spotify clone
// entry point: (server.js) 
// test command: 
// git repository: 
// keywords: 
// author: krishna kant
// license: (ISC) 
// type: (commonjs) 
// About to write to C:\Users\kannu\Desktop\Sigma-Web-Development\Lec-85 Backend, Node.js and npm\package.json:

// {
//   "name": "spotify",
//   "version": "1.0.0",
//   "description": "spotify clone",
//   "main": "server.js",
//   "scripts": {
//     "test": "echo \"Error: no test specified\" && exit 1",
//     "start": "node server.js"
//   },
//   "author": "krishna kant",
//   "license": "ISC",
//   "type": "commonjs"
// }

// Is this OK? (yes) yes


// npm install slugify

// added 1 package, and audited 2 packages in 2s
// found 0 vulnerabilities