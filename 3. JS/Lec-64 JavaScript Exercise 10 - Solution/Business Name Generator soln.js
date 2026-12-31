/* Create a business name generator by combining first line of adjectives and shop name and another word.

Adjectives:
Crazy
Amazing
Fire

Shop Name:
Engine
Foods
Garments

Another Word:
Bros
Limited
Hub

eg. Crazy Foods Limited; Crazy Engine Hub

*/

let ran1 = Math.floor(Math.random()*3)
let ran2 = Math.floor(Math.random()*3)
let ran3 = Math.floor(Math.random()*3)

let adj = {
    0: "Crazy",
    1: "Amazing",
    2: "Fire"
};
let Shop = {
    0: "Engine",
    1: "Foods",
    2: "Garments"
};
let another = {
    0: "Bros",
    1: "Limited",
    2: "Hub"
};

let BusinessName = adj[ran1]+" "+Shop[ran2]+" "+another[ran3]

console.log(BusinessName)