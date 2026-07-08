// We can only change the text, elements, HTML, Attributes

let h1= document.querySelector("h1");
console.log(h1.tagName);
console.log(h1);
console.log(h1.nodeName); 



console.log(h1.innerText);
console.log(h1.textContent);




//we can change the text from the html here by using innertext
let h2= document.querySelector("h2");
h2.innerText="no we won't    \n    mind at all";
console.log(h2.innerText);
console.log(h2.textContent);


//we can change the Element & Text both from the html here by using innerHTML

let h3= document.querySelector("h3");
h3.innerHTML= "<p>hello bro</p>"; //for element
// h3.innerHTML= "hello bro";//for text
console.log(h3.innerText);
console.log(h3.textContent);
console.log(h3.innerHTML);



