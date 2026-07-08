// Using 'var' (old way, function-scoped)
var x = 10;  // x can be reassigned
console.log(x); // Output: 10

// Using 'let' (modern, block-scoped)
let y = 20;
console.log(y); // Output: 20

// Using 'const' (block-scoped, cannot be reassigned)
const z = 30;
console.log(z); // Output: 30


// ===================================================================
let c = 100;      // Number
c = "Hello JS";   // Now c is a String
console.log(c);   // Output: "Hello JS"
// ===================================================================

// Hoisting
console.log(d); // Output: undefined
var d = 50;
// var variables are hoisted, meaning they are "moved" to the top during compilation, but only declaration, not assignment.

// let and const are not hoisted in the same way:
console.log(e); // ❌ ReferenceError
let e = 60;

// ====================================================================
let b;
console.log(b);       // Output: undefined (no value assigned)

let d = null;
console.log(d);       // Output: null (explicitly empty)

let isActive = true;   // boolean true
let isLoggedIn = false; // boolean false

// =========================================================================

let x = "example";
let k = Number(x);
let k1 = String(x);
let k2 = Boolean(x);
let number = BigInt(23432432);

// ===========================================================================

let num = Number(prompt("Enter a number"));
console.log(num, typeof num);
