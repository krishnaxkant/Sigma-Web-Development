import http from 'node:http'
const hostname = '127.0.0.1'
const port = 3000

const server = http.createServer((req, res)=>{
    res.statusCode = 200;
    res.setHeader('content-type', 'text/plain');
    res.end('Hello World27\n')
})

server.listen(port, hostname, ()=>{
    console.log(`Server running at http://${hostname}:${port}`);
});

// npm install --global nodemon  (restarts server automatically, while changing server codebase)
// nodemon main.js (after running this, main.js mai code change k according server auto restart hota rahega)

