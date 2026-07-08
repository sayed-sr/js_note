//creating an element in js
let p = document.createElement("p");
p.innerHTML='i love chicken';
let body = document.querySelector("body");

//shorthand
p.setAttribute('style', 'background-color: black; color: green;')


body.append(p);
console.log(body);



let button = document.createElement("button");
button.innerText="click me";
p.prepend(button);


let div = document.querySelector(".box");
div.setAttribute('class', `${div.getAttribute("class")} box2`);
console.log(div.getAttribute("class"));