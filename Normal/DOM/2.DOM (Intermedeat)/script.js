let div = document.querySelectorAll("div");
console.log(div); // this is node list


// just to learn 
let a = document.getElementsByTagName("div");
console.log(a); // this is HTMLCollection

console.log(document.getElementById("heading"));

// or,
// let div = document.querySelector("#heading");
// console.log(div); 



console.log(document.getElementsByClassName("hi"));
// or,
// let div = document.querySelector(".hi");
// console.log(div); 


let falna = document.getElementById("falna");
console.log(falna.firstChild);
console.log(falna.lastChild);
console.log(falna.children);
console.log(falna.childNodes);
 