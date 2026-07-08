// 1 Number Type
let a = 10;
let b = 3.5;

console.log(typeof a);
// Output: number

console.log(typeof b);
// Output: number
// JavaScript has only one numeric type: number


// 2 Integer vs Float Behavior
console.log(5 / 2);
// Output: 2.5   (no integer division like C++)

// 3. Special Numeric Values
console.log(1 / 0);
// Output: Infinity

console.log(-1 / 0);
// Output: -Infinity

console.log("a" / 2);
// Output: NaN => NaN = Not a Number (but type is still number)

console.log(typeof NaN);
// Output: number

// 4 Checking Numbers
console.log(Number.isNaN(NaN));
// Output: true

console.log(Number.isInteger(10));
// Output: true

console.log(Number.isInteger(10.5));
// Output: false

// 5 Converting to Number
console.log(Number("123"));
// Output: 123

console.log(parseInt("123px"));
// Output: 123

console.log(parseFloat("3.14kg"));
// Output: 3.14