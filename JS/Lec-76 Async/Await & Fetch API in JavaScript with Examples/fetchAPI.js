async function getData() {
    let x = await fetch("https://jsonplaceholder.typicode.com/posts",{
        method: "POST",
        body: JSON.stringify({
            title: "foo",
            body: "bar",
            userId: 1,
        }),
        headers: {
            "content-type": "application/json; charset=UTF-8",
        },
    })

    let data = await x.json()
    return data
}

let y = await getData()
console.log(y)


// Explanation

// ASYNC / AWAIT + FETCH API + POST REQUEST
// ASYNC FUNCTION:
// async keyword kisi function ko asynchronous banata hai.
// Async function hamesha ek Promise return karta hai.
// Iske andar hum await keyword ka use kar sakte hain.

async function getData() {

    // FETCH API + POST REQUEST:
    // fetch() ka use server ke saath HTTP request bhejne ke liye hota hai.
    // Yahan hum JSONPlaceholder API ko POST request bhej rahe hain.
    //
    // POST method ka use server ko naya data send/create karne ke liye hota hai.
    //
    // await ka matlab hai ki is async function ki execution
    // yahan rukegi jab tak fetch() ka Promise settle nahi ho jata.
    //
    // Dhyan rahe: await poore JavaScript program ko block nahi karta,
    // sirf current async function ko pause karta hai.

    let a = await fetch("https://jsonplaceholder.typicode.com/posts", {

        // METHOD:
        // Specify karte hain ki server ko kis type ki HTTP request bhejni hai.
        method: "POST",

        // BODY:
        // Server ko jo data send karna hai, woh yahan likhte hain.
        //
        // Hum JavaScript object send kar rahe hain:
        // title, body aur userId.
        //
        // JSON.stringify() JavaScript object ko JSON string mein convert karta hai,
        // kyunki request body mein JSON data send karna hai.

        body: JSON.stringify({
            title: "foo",
            body: "bar",
            userId: 1,
        }),

        // HEADERS:
        // Headers server ko request ke baare mein additional information dete hain.
        //
        // Content-Type batata hai ki hum server ko JSON format mein data bhej rahe hain.
        headers: {
            "content-type": "application/json; charset=UTF-8",
        },
    })


    // RESPONSE KO JSON MEIN CONVERT KARNA:
    // fetch() se humein Response object milta hai, direct JSON data nahi.
    //
    // x.json() response body ko read karke JSON parse karta hai.
    // x.json() bhi ek Promise return karta hai.
    //
    // Isliye yahan bhi await lagaya hai taaki parsing complete hone ke baad
    // actual JavaScript data 'data' variable mein store ho.

    let data = await a.json()


    // RETURN:
    // Parsed response data ko function ke bahar return kar rahe hain.
    //
    // Kyunki function async hai, returned data automatically
    // ek resolved Promise ke through milega.

    return data
}


// FUNCTION CALL:
// getData() ko execute kar rahe hain.
//
// getData() ek Promise return karta hai.
// await us Promise ke resolve hone ka wait karta hai
// aur actual returned data ko variable 'y' mein store karta hai.
//
// Top-level await ES modules mein supported hai.

let b = await getData()


// OUTPUT:
// Server se mila actual response console mein print hoga.
console.log(b)


// EXPECTED OUTPUT (JSONPlaceholder ka simulated response):
//
// {
//     title: "foo",
//     body: "bar",
//     userId: 1,
//     id: 101
// }
//
// NOTE:
// JSONPlaceholder ek fake testing API hai.
// Ye POST request ka simulated response deta hai;
// database mein permanently data save nahi karta.
