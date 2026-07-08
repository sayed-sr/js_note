//  reuse or compose

const toLower = str => str.toLowerCase();
const removeSpaces = str => str.replaceAll(' ', '');
const atTheRate = str => '@' + str;

let str = "Manas Kumar Lal";
let result = atTheRate(removeSpaces(toLower(str)));
console.log(result);



//  simple verson
// Step 1: make everything lowercase
// function toLower(str) {
//   return str.toLowerCase();
// }

// // Step 2: remove spaces
// function removeSpaces(str) {
//   return str.replaceAll(" ", "");
// }

// // Step 3: add '@' at the beginning
// function addAtTheRate(str) {
//   return "@" + str;
// }

// // ---------------- Example ----------------
// let str = "Manas Kumar Lal";

// // Apply step by step
// let lower = toLower(str);          // "manas kumar lal"
// let noSpaces = removeSpaces(lower); // "manaskumarlal"
// let finalResult = addAtTheRate(noSpaces); // "@manaskumarlal"

// console.log(finalResult);




//  do not Iterate

// XImperative Style ***
let evens1 = [];
for (let n of [1, 2, 3, 4]) {
if (n%20) evens1.push(n);
}


// MFP (Declarative) Style
const evens2 = [1, 2, 3, 4].filter(n => n % 2 == 0);