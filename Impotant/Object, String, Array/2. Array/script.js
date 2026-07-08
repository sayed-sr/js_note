let arr1 = [4, 5, 10, 23];
let arr2 = ["apple", "mango", "lichi"];
let arr3 =["manas", 15, "bhagalpur"];
let arr4 = [2, 3, 4, "mk1", [2, 3,5 ]]
console.log(arr1);
console.log(arr2);
console.log(arr3);
console.log(arr4);


let arr6=[20]//here 20 is a item of the array
let carr = new Array(20)
//here there are 20 items in this array and those 20 items are 0
console.log(arr6)
console.log(carr)


// typeof array is not "Array", it's an "Object".
// Array is a special type of object
// Arrays are mutable. we can change the main array


let arr5 = [1, 3, 5, 8];
console.log(arr5[0])
console.log(arr5[2])
arr5[2] = 99;
console.log(arr5)
arr5[0] = 100;
console.log(arr5);




// ---------- Methods ----------

let arr = [1, 2, 3, 4, 5];

// ---------- Basic Methods ----------

// push() → adds element(s) at the END → changes array
arr.push(6);
console.log(arr); // [1,2,3,4,5,6]

// pop() → removes the LAST element → changes array
arr.pop();
console.log(arr); // [1,2,3,4,5]

// unshift() → adds element(s) at the START → changes array
arr.unshift(0);
console.log(arr); // [0,1,2,3,4,5]

// shift() → removes the FIRST element → changes array
arr.shift();
console.log(arr); // [1,2,3,4,5]

// splice(start, deleteCount, ...items) → adds/removes elements → changes array
arr.splice(2, 1, 99); 
console.log(arr); // [1,2,99,4,5]

// slice(start, end) → copies part → does NOT change original
let sliced = arr.slice(1, 4);
console.log(sliced); // [2,99,4]

// concat() → joins arrays → does NOT change original
let arr7 = [6, 7];
let merged = arr.concat(arr7);
console.log(merged); // [1,2,99,4,5,6,7]

// join(separator) → joins into string → does NOT change original
console.log(arr.join("-")); // "1-2-99-4-5"

// toString() → converts to string → does NOT change original
console.log(arr.toString()); // "1,2,99,4,5"

// includes(value) → checks if value exists → true/false
console.log(arr.includes(99)); // true

// indexOf(value) → gives index (or -1 if not found)
console.log(arr.indexOf(99)); // 2

// reverse() → reverses → changes array
arr.reverse();
console.log(arr); // [5,4,99,2,1]

// sort() → sorts alphabetically → changes array
let nums = [20, 5, 100, 50];
nums.sort();
console.log(nums); // [100,20,5,50] (alphabetical)
nums.sort((a, b) => a - b); 
console.log(nums); // [5,20,50,100] (numeric)

// find(callback) → first element matching condition
let found = arr.find(el => el > 3);
console.log(found); // 5

// flat(depth) → flattens nested arrays
let nested = [1, [2, [3, 4]], 5];
console.log(nested.flat(1)); // [1,2,[3,4],5]
console.log(nested.flat(2)); // [1,2,3,4,5]

// ---------- Functional Methods ----------

let arr8 = [5, 4, 99, 2, 1]; // current array

// forEach(callback) → runs function on each element → no return
arr.forEach(function(el) {
  console.log(el * 2); 
});
// logs: 10, 8, 198, 4, 2

// map(callback) → creates NEW array after applying function
let doubled = arr8.map(function(el) {
  return el * 2;
});
console.log(doubled); // [10, 8, 198, 4, 2]

// filter(callback) → creates NEW array with elements that pass condition
let evens = ar8r.filter(function(el) {
  return el % 2 === 0;  // keep only even numbers
});
console.log(evens); // [4, 2]

// reduce(callback, initialValue) → reduces array to single value
let sum = arr8.reduce(function(acc, el) {
  return acc + el;  // accumulate by adding each element
}, 0);
console.log(sum); // 111
// the starting value of acc is 0 .


let test = fruits.find(function
(item) {
return item === "mango" }
)
console.log(test)






// ===================================================================

// To properly sort numbers → always use (a, b) => a - b.

// Mixed arrays need custom logic (typeof).






// int
let num = [50, 5, 100, 20];

// Default sort (alphabetical as strings)
console.log(num.sort()); 
// [100,20,5,50] ❌ not numeric

// Correct numeric ascending sort
console.log(num.sort((a, b) => a - b)); 
// [5,20,50,100]

// Correct numeric descending sort
console.log(num.sort((a, b) => b - a)); 
// [100,50,20,5]


// string
let fruits = ["banana", "apple", "cherry", "date"];

// Alphabetical (default)
console.log(fruits.sort()); 
// ["apple", "banana", "cherry", "date"]

// Reverse alphabetical
console.log(fruits.sort().reverse()); 
// ["date", "cherry", "banana", "apple"]


// mix
let mixed = [20, "apple", 5, "banana", 100, "cherry"];

// Default sort (Unicode / string order)
console.log(mixed.sort()); 
// [100,20,5,"apple","banana","cherry"]

// If you want numbers first, then strings
let sortedMixed = mixed.sort((a, b) => {
  if (typeof a === "number" && typeof b === "number") {
    return a - b; // numeric sort for numbers
  }
  if (typeof a === "string" && typeof b === "string") {
    return a.localeCompare(b); // alphabetic sort for strings
  }
  return typeof a === "number" ? -1 : 1; // numbers before strings
});
console.log(sortedMixed);
// [5,20,100,"apple","banana","cherry"]
