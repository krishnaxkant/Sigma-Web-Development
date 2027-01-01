import express from 'express'
const app = express()
const port = 3000

//app.get or app.post or app.put or app.delete(path, handler)
app.get('/', (req, res)=>{
    res.send("Hello World!")
})

app.get('/about', (req, res)=>{
    res.send("About us")
})

app.get('/contact', (req, res)=>{
    res.send("contact us")
})

app.get('/blog', (req, res)=>{
    res.send("our blog")
})

app.get('/blog/intro-to-js', (req, res)=>{
    // logic to fetch intro-to-js from db 
    res.send("Hello Intro-to-JS")
})

app.get('/blog/intro-to-python', (req, res)=>{
    // logic to fetch intro-to-python from db

    // For URL: http://localhost:3000/blog/intro-to-python?mode=dark&region=in
    console.log(req.params)     // output: {slug: 'intro-to-python'}
    console.log(req.query)      // output: {mode: 'dark', region: 'in'}

    res.send("Hello Intro-to-Python")
})

app.listen(port, ()=>{
    console.log(`Example port listening on port ${port}`)
})


// visit localhost:3000;                            you'll get "Hello World!"
// visit localhost:3000/about;                      you'll get "About us"
// visit localhost:3000/contact;                    you'll get "contact us"
// visit localhost:3000/blog;                       you'll get "our blog"
// visit localhost:3000/blog/intro-to-js;           you'll get "Hello Intro-to-JS"
// visit localhost:3000/blog/intro-to-python;       you'll get "Hello Intro-to-Python"

// if you visit localhost:3000/blog/blog-1;         you'll get "Cannot GET /blog-1"


app.get('/blog/:slug', (req, res)=>{
    //logic to fetch {slug} from the db
    res.send(`hello ${req.params.slug}`)
})

// if you visit localhost:3000/blog/"anything"      you'll get hello "anything" (it won't show Cannot GET /"anything")

app.get('/blog/:slug/:second', (req, res)=>{
    // logic to fetch {slug} from db
    res.send(`hello ${req.params.slug} and ${req.params.second}`)
})

// if you visit localhost:3000/blog/"anything-1"/"anything-2"       you'll get hello "anything-1" and "anything-2"



// If we search "chatgpt" ON GOOGLE, we get-

// https://www.google.com/search?q=chatgpt&sca_esv=11b0a881aebb7b08&sxsrf=AKL5yDjFzBr3zRfY9aENegeU3pAa0KhWDg%3A1798778552347&source=hp&ei=uC43a-WTE8uQseMPz5DNaQ&iflsig=AHSINFcAAAAAazc8yJM6J5ajYLI3GgxJSaj7V6HVmc44&gs_psrp=AOIjyqPpcBT51HfGyp75BnsY6UY_Z3npHWa6c7OMgV5XdnZ6ZUgZKLgwxintfBAZjubJJRx0dada&oq=&gs_lp=Egdnd3Mtd2l6IgAqEAgAGJ0GGOgGGN0FGOoCGCcyEBAjGJ0GGOgGGN0FGOoCGCcyBxAjGOoCGCcyBxAjGOoCGCcyBxAjGOoCGCcyBxAjGOoCGCcyBxAjGOoCGCcyEBAjGJ0GGOgGGN0FGOoCGCcyBxAjGOoCGCcyBxAjGOoCGCcyDRAjGMkCGPAFGOoCGCdInCVQAFgAcAF4AJABAJgBAKABAKoBALgBAcgBAJgCAaACHagCCpgDHfEFyT647W5ijdSSBwExoAcAsgcAuAcAwgcDNC0xyAcZgAgB&sclient=gws-wiz

// here, param(parameter) is "search"
// here, querry is "q=chatgpt&sca_"     (q means querry here)


//-------------------------------------------------------------------------------------------------------------------------------------

// How to display as Public File to Public....

// In this Folder, We have total 2 files:-
// 1. kannu.txt (in public folder)
// 2. krishna.txt

// agar abhi search karein: localhost:3000/kannu.txt,
// we get "Cannot GET /kannu.txt"

// but if we do-
app.use(express.static('public'))

// to ab public folder mai jo content hai, vo publically visible hoga...

// if we search localhost:3000/kannu.txt
// we get, "Hey! This a Public File...."

// if we search localhost:3000/krishna.txt
// we get "Cannot GET /krishna.txt"


// app.use(express.static('public1'))
// app.use(express.static('public2'))
// app.use(express.static('public3'))
// app.use(express.static('public4'))
// we can use this multiple times according to our need.....( means for multiple folders )