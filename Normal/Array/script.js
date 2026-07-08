// 1. Creating Arrays
let numbers = [1, 2, 3, 4, 5];  // Number array
let mixed = [1, "JS", true];     // Can hold multiple types

console.log(numbers); 
// Output: [1, 2, 3, 4, 5]

console.log(mixed);
// Output: [1, "JS", true]

//Arrays are dynamic, you can add/remove elements anytime.

// 2. Accessing Array Elements
console.log(numbers[0]); // Output: 1
console.log(numbers[4]); // Output: 5

numbers[1] = 20;         // Modifying value
console.log(numbers);
// Output: [1, 20, 3, 4, 5]
// Negative indexes don’t work like Python: numbers[-1] → undefined

// 3. Array Length
console.log(numbers.length);
// Output: 5

// 4. Adding / Removing Elements
let arr = [1, 2, 3];

// Add at end
arr.push(4);  
console.log(arr); // [1, 2, 3, 4]

// Remove from end
arr.pop();      
console.log(arr); // [1, 2, 3]

// Add at start
arr.unshift(0); 
console.log(arr); // [0, 1, 2, 3]

// Remove from start
arr.shift();    
console.log(arr); // [1, 2, 3]

// 5. Iterating Over Arrays
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
// Output: 1 2 3

for (let value of arr) {
    console.log(value);
}
// Output: 1 2 3

// 6. Common Array Methods==============================================
indexOf() / includes()
console.log(arr.indexOf(2)); // Output: 1
console.log(arr.includes(5)); // Output: false

join()
console.log(arr.join(", ")); 
// Output: 1, 2, 3

slice() / splice()
console.log(arr.slice(1, 3)); 
// Output: [2, 3]  -> does not modify original array

arr.splice(1, 1, 20, 30);    
// From index 1, remove 1 element, insert 20,30
console.log(arr); 
// Output: [1, 20, 30, 3] -> does modify original array
// ====================================================================

// 7. Array Iteration Methods (ES6+)=======================================

// forEach() → simple iteration
arr.forEach((value, index) => {
    console.log(index, value);
});
// Output:
// 0 1
// 1 20
// 2 30
// 3 3

// map() → transform array
let squares = arr.map(x => x * x);
console.log(squares);
// Output: [1, 400, 900, 9]
// Creates a new array. Original array stays the same.

// filter() → filter array based on condition
let even = arr.filter(x => x % 2 === 0);
console.log(even);
// Output: [20, 30]

// reduce() → reduce array to single value
let sum = arr.reduce((acc, curr) => acc + curr, 0);
console.log(sum);
// Output: 54

// acc → accumulator
// curr → current value
// 0 → initial value


// find() → Find ONE element
// Returns the first element that matches a condition
// Stops searching once found
let arr = [10, 20, 30, 40];
let result = arr.find(x => x > 25);

console.log(result);
// Output: 30

// every() → Check ALL elements
// Returns true if ALL elements satisfy the condition
let arr = [2, 4, 6, 8];
let isAllEven = arr.every(x => x % 2 === 0);
console.log(isAllEven);
// Output: true

// some() 
// Returns true if AT LEAST ONE element matches
let arr = [1, 3, 5, 8];
console.log(arr.some(x => x % 2 === 0));
// Output: true
// =====================================================================
// 8. Multi-Type Arrays & Nested Arrays
let nested = [1, [2, 3], 4];
console.log(nested[1][0]); 
// Output: 2

let mixed = [1, "Hello", true];
console.log(mixed[1]); 
// Output: Hello
