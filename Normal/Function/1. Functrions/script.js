// 1. Function Declaration 

function add(a, b) {
    return a + b;
}

console.log(add(5, 3)); 
// Output: 8


// Function declarations are hoisted (can be called before definition).

console.log(sum(2, 3)); // Output: 5

function sum(x, y) {
    return x + y;
}

// 2. Function Expression

const multiply = function (a, b) {
    return a * b;
};

console.log(multiply(4, 5)); 
// Output: 20



// Function expressions are NOT hoisted.

console.log(test()); // ❌ Error

const test = function () {
    return "Hello";
};

// 3. Arrow Functions 
// Shorter syntax, 

const subtract = (a, b) => {
    return a - b;
};

console.log(subtract(10, 4)); 
// Output: 6



// 4. Arrow Function vs Normal Function 


function normalFunc() {
    console.log(this);
}

const arrowFunc = () => {
    console.log(this);
}


// 5. Function Parameters & Default Values
function greet(name = "Guest") {
    return "Hello " + name;
}

console.log(greet("Shafiqul")); 
// Output: Hello Shafiqul

console.log(greet()); 
// Output: Hello Guest


// 6. Returning Multiple Values (Using Object / Array)
function getValues() {
    return [10, 20];
}

let result = getValues();
console.log(result); 
// Output: [10, 20]

console.log(result[0]); 
// Output: 10

// 7. Functions as Values 

function sayHello() {
    return "Hello";
}

let fn = sayHello;  // assigning function to variable

console.log(fn()); 
// Output: Hello




// 8. Callback Function  => A function you pass into another function so it can be called later.
function process(value, callback) {
    return callback(value);
}

function double(x) {
    return x * 2;
}

console.log(process(5, double)); 
// Output: 10