// 1. Arithmetic Operators

let a = 10;
let b = 3;

console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.3333333333333335
console.log(a % b); // 1
console.log(a ** b); // 10^3 = 1000 (exponentiation)




// 2. Assignment Operators
let x = 5;

x += 3; // x = x + 3 → 8
x -= 2; // x = x - 2 → 6
x *= 2; // x = x * 2 → 12
x /= 4; // x = x / 4 → 3
x %= 2; // x = x % 2 → 1


//3. Comparison Operators 
let p = 10;
let q = "10";

console.log(p == q);  // true  → checks value only (type coercion)
console.log(p === q); // false → checks value AND type
console.log(p != q);  // false → not equal (value only)
console.log(p !== q); // true  → not equal (value or type)
console.log(p > 5);   // true
console.log(p < 5);   // false
console.log(0 == false);  // true  (0 is falsy)
console.log(0 === false); // false (different types)

// == → loose equality → converts types before comparison
// === → strict equality → no type conversion



//4. Logical Operators
let isLoggedIn = true;
let isAdmin = false;

console.log(isLoggedIn && isAdmin); // false
console.log(isLoggedIn || isAdmin); // true
console.log(!isLoggedIn);           // false


//5. Increment / Decrement Operators
let i = 5;

console.log(i++); // 5 → post-increment, i becomes 6 after
console.log(++i); // 7 → pre-increment, i becomes 7 immediately

console.log(i--); // 7 → post-decrement, i becomes 6 after
console.log(--i); // 5 → pre-decrement


//6. Ternary Operator=>    (cond) ? val1 : val2
let age = 20;
let status = (age >= 18) ? "Adult" : "Minor";
console.log(status); // Output: Adult
