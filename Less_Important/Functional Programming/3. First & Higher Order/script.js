//  1st calss

function greetHello() {
  return "Hello";
}

function greetNamaste() {
  return "Namaste";
}

function greetWithName(fn, name) {
  return fn() + " " + name;
}

// Example usage
let result1 = greetWithName(greetHello, "Manas Kumar Lal");
console.log(result1); // Hello Manas Kumar Lal

let result2 = greetWithName(greetNamaste, "Manas Kumar Lal");
console.log(result2); // Namaste Manas Kumar Lal



//  Higher order
// Higher-order function: takes a function as argument
function greet(fn, name) {
  return fn(name);
}

// Simple function to pass as argument
function sayHello(name) {
  return "Hello " + name;
}

function sayNamaste(name) {
  return "Namaste " + name;
}

// Using the higher-order function
console.log(greet(sayHello, "Manas"));   // Hello Manas
console.log(greet(sayNamaste, "Manas")); // Namaste Manas

