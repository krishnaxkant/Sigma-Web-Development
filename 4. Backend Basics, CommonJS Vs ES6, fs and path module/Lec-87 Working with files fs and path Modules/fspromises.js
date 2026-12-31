import fs from "fs/promises"

let a = await fs.readFile("krishna.txt")        // here we can use "await" without use of "async", because we are working in a module
console.log(a.toString())

// output:

// Krishna is a good boy
// KrishnaRobo