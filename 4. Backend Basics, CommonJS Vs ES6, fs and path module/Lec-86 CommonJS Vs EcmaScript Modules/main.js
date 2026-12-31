const http = require('node:http');
const hostname = '127.0.0.1'
const port = 3000
const server = http.createServer((req, res) => {
    res.statusCode = 200
    res.setHeader('content-Type', 'text/plain')
    res.end('<h1>Hello World</h1>')                     //<h1>Hello World</h1>
})

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}`)
})



// {
//     const http = require('node:http');
//     const hostname = '127.0.0.1'
//     const port = 3000
//     const server = http.createServer((req, res) => {
//         res.statusCode = 200
//         res.setHeader('content-Type', 'text/html')          //text/html se hello world ek web page pr show hoga
//         res.end('<h1>Hello World</h1>')                     //Hello World
//     })

//     server.listen(port, hostname, () => {
//         console.log(`Server running at http://${hostname}:${port}`)
//     })
// }



// CommonJS

// 'require' keyword id used to import modules in javaScript (ise kehete hai ki commonJS ki help se modules ko import kr rhe h)



// EcmaScript(ES6)

// agar package.json mai "type": "commonJS" ko hta ke "type": "module" krdiya jaaye to hum modules ko import krne k liye 'require' keyword use nahi kr sakte...; when "type": "module" is their in package.json, we use "import http from 'node:http'"


// File extension	Module system

//      .js	        package.json ke type par depend
//      .mjs	    Always ESM
//      .cjs	    Always CommonJS