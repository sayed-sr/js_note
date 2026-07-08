// JavaScript strings are immutable (you cannot change characters in place).

// 1. Creating Strings
let s1 = "Hello";
let s2 = 'World';
let s3 = `Hello World`; // template literal

console.log(s1, s2, s3);
// Output: Hello World Hello World




// 2. String Length
let str = "JavaScript";
console.log(str.length);
// Output: 10



//3. Accessing Characters (Read-Only)
let text = "JS";
console.log(text[0]);
// Output: J

console.log(text[1]);
// Output: S

text[0] = "X"; // No error, but no change
console.log(text);
// Output: JS




//4. Template Literals (Recommended)
let name = "Shafiqul";
let age = 25;

console.log(`Name: ${name}, Age: ${age}`);
// Output: Name: Shafiqul, Age: 25


// 5. Comparing Strings
console.log("abc" === "abc");
// Output: true

console.log("abc" === "ABC");
// Output: false
// String comparison is by value, unlike objects.


//6. Important String Methods (Most Used)=========================================

// toUpperCase() / toLowerCase() =>
let msge = "Hello JS";

console.log(msge.toUpperCase());
// Output: HELLO JS

console.log(msge.toLowerCase());
// Output: hello js

// trim() (Removes whitespace) =>
let input = "   hello   ";
console.log(input.trim());
// Output: "hello"

// includes() =>
let sentence = "I love JavaScript";
console.log(sentence.includes("love"));
// Output: true

console.log(sentence.includes("python"));
// Output: false

// startsWith() / endsWith() =>
let file = "index.html";

console.log(file.startsWith("index"));
// Output: true

console.log(file.endsWith(".html"));
// Output: true

// slice() =>
let word = "JavaScript";

console.log(word.slice(0, 4));
// Output: Java

console.log(word.slice(4));
// Output: Script

console.log(word.slice(-6));
// Output: Script

// substring() (Similar to slice, but no negative index) =>
console.log(word.substring(0, 4));
// Output: Java

// replace() / replaceAll() =>
let text = "I like JS";

console.log(text.replace("JS", "JavaScript"));
// Output: I like JavaScript

let msg = "ha ha ha";

console.log(msg.replaceAll("ha", "ho"));
// Output: ho ho ho

// split() (String → Array) =>
let csv = "a,b,c";

let arr = csv.split(",");

console.log(arr);
// Output: ["a", "b", "c"]

// ================================================================================
// 7. String Immutability
let str1 = "Hello";

str1.toUpperCase();

console.log(str1);
// Output: Hello (unchanged)

// Correct way:

str1 = str1.toUpperCase();

console.log(str1);
// Output: HELLO


// 8. Looping Over a String
let text = "JS";

for (let char of text) {
    console.log(char);
    // Output:
    // J
    // S
}



//9. concat() — Join Strings
let a = "Hello";
let b = "World";

let result = a.concat(" ", b);

console.log(result);
// Output: Hello World


// 10. indexOf() — Find First Occurrence
let text = "JavaScript";

console.log(text.indexOf("a"));
// Output: 1

console.log(text.indexOf("x"));
// Output: -1


// 11. startsWith() — Check Beginning
let filename = "index.html";

console.log(filename.startsWith("index"));
// Output: true

console.log(filename.startsWith("home"));
// Output: false

// 12. endsWith() — Check Ending
console.log(filename.endsWith(".html"));
// Output: true

console.log(filename.endsWith(".js"));
// Output: false

// 13. repeat() — Repeat String
let word1 = "Hi ";

console.log(word1.repeat(3));
// Output: Hi Hi Hi
// Argument must be a non-negative integer

// 14. charAt() — Character at Index
let lang = "JavaScript";

console.log(lang.charAt(4));
// Output: S


// 15. search() — Find Index Using Pattern
let msg2 = "I love JS and JS loves me";
console.log(msg2.search("JS"));
// Output: 7