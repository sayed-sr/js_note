// 1. Basic Example
function sum(...numbers) {
    return numbers.reduce((acc, val) => acc + val, 0);
}
console.log(sum(1, 2, 3, 4));
// Output: 10
// ...numbers gathers all arguments into an array


// 2. Rest with Normal Parameters
function greet(firstName, ...titles) {
    console.log(firstName);
    console.log(titles);
}

greet("Shafiqul", "Mr.", "Engineer", "Developer");
// Output:
// Shafiqul
// ['Mr.', 'Engineer', 'Developer']


// 3. Rest with Destructuring (Arrays)
let [first, ...rest] = [1, 2, 3, 4];

console.log(first);
// Output: 1

console.log(rest);
// Output: [2, 3, 4]




// 4. Rest with Destructuring (Objects)
let obj = { a: 1, b: 2, c: 3 };

let { a, ...others } = obj;

console.log(a);
// Output: 1

console.log(others);
// Output: { b: 2, c: 3 }




// Difference
// | Feature  | Spread (`...`)           | Rest (`...`)                      |
// | -------- | ------------------------ | --------------------------------- |
// | Used for | Expanding arrays/objects | Gathering multiple elements/props |
// | Context  | RHS (right-hand side)    | LHS (left-hand side / parameters) |
// | Example  | `[...arr1, ...arr2]`     | `function(...args){}`             |




// SPREAD: expand an array into individual elements
let nums = [1, 2, 3];
let moreNums = [0, ...nums, 4];
console.log(moreNums); 
// Output: [0, 1, 2, 3, 4]

// REST: gather multiple arguments into an array
function sumAll(...numbers) {
    return numbers.reduce((acc, val) => acc + val, 0);
}

console.log(sumAll(...moreNums)); 
// Output: 10 (0+1+2+3+4)
