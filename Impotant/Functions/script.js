
//default parameters
function greetName(name= "Guest") {
console.log("Hello," + name + "!");
}
greetName("MKL"); // Output: Hello, MKL!
greetName(); // Output: Hello, Guest!



// Return Function
function sum (a,b){
    return a+b;
}
let res = console.log(sum(5,6));





// Function Type

// 1. Function Declaration 
function greet1(){
    console.log(" Function Declaration ")
}

greet1();


// 2. Function Expression  
const greet2 = function(){
console.log(" Function Expression ")

}
greet2();


// 3. Arrow Function

let s = ()=>{
console.log ("Arrow Function");
}

s();


// 4. Anonymous Function

//syntax setTimeout (function, timeout)

setTimeout(function(){
    console.log ("Anonymous Function 1")
}, 2000);



let alpha= ()=>{
    console.log("Anonymous Function 2")
}

setTimeout (alpha, 3000);