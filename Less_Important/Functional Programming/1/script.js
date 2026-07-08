// imperative programming
let arr1 = [1,2,3,4,5];
let double1 = [];
for(let i=0; i<arr1.length; i++){
double1.push(arr1[i] * 2)
}
console.log(double1)


// ================= or ========================
// Declarative Programming
let arr2 = [1, 2, 3, 4, 5];
let double2 = arr2.map(function (elem) {
return (elem * 2)
})
console.log(double2)



// PURE FUNCTIONS*****

function sum(a, b){
return a + b;
}
let result = sum(1,5)
console.log(result)


// IMPURE FUNCTIONS*****

function sum(a, b){
let sum = a + b;
console.log(sum)
}
sum(1,5)



// =================== mutable =======================================
// The topics they are mutable we can change them directly but it is at a good practice we should make a copy and then make a change in that case the copy would be the new object or array or the output in that case the original thing will not be changed and will have a new thing to work with

// bad pratice

let obj1 = {
  name: 'Manas Kumar Lal'
}

function replaceName1(name) {
  obj1.name = name; // directly modifies the original
}

console.log(obj1)     // { name: 'Manas Kumar Lal' }
replaceName1("Muskan")
console.log(obj1)     // { name: 'Muskan' }  <-- original object changed


// good pratice

let obj2 = {
  age: 21,
  name: 'Manas Kumar Lal'
};

function replaceName2(name) {
  let newObj = { ...obj2, name };
  console.log(newObj);
  return newObj;
}

console.log(obj2);
let ReplacedObj2 = replaceName2("Muskan");
console.log(obj2);
console.log(ReplacedObj2);


//  best pratice
function replaceName3(obj, name) {
  return { ...obj, name };
}

let obj3 = { age: 21, name: 'Manas Kumar Lal' };

console.log(obj3);
let ReplacedObj3 = replaceName3(obj3, "Muskan");
console.log(obj3);
console.log(ReplacedObj3);


//   exercise

let arr3 = ["alu", "gobi", "kaddu"];
function removeLastItem(arr3) {
let newArr = arr3.slice(0, -1)
// let newArr = arr3.slice(0, arr3.length-1) ;  same 
return newArr;
}
let newArr = removeLastItem(arr3);
console.log(newArr)
console.log(arr3)




//  avoid shared state

//  Bad Partice
let total = 0;

function addAmout (amount) {
total+=100 // total = total +
100
}
addAmout (100)
console.log(total);


//  Good Pratice
function add(a, b) {
return a + b;
}
let res = add (5, 6);
console.log(res)



// ================== Avoid Side Effect ==================

// ❌ Side Effect
// This function interacts with the outside world (console), 
// so its behavior is not fully predictable from input alone.
function logMessage(msg) {
  console.log(msg); // side effect: interacts with console
}

// ✅ No Side Effect (Pure Function)
// This function only depends on its input and returns a value.
// No external interaction, so no side effects.
function getGreeting(name) {
  return `Hello, ${name}`; // fixed template literal
}
