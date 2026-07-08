let div = document.querySelector("div");

let ele=document.createElement('p');
ele.innerHTML="New paragraph";

div.append(ele);//addds at last inside the div
div.prepend(ele);//adds at first inside the div

div.before(ele);//adds outside before the div
div.after(ele);//adds outside after the div


//shorthand => div.insertAdjacentElement("afterend", ele);

//div.remove();  //this removes everything from the div
//or,
// let p= div.children[3];
// p.remove();




//parent

// let alpha document.querySelector('#alpha'); alpha.style.backgroundColor = 'blue';
// let parentNode alpha.parentNode parentNode.append(elem);
// let newElem document.createElement('div'); newElem.innerText = "hello";
// parentNode.replaceChild(newElem, alpha) parentNode.removeChild(newElem)






// Attributes
//getAttribute(attr) => to get Attribute value
//setAttribute(attr, new_value) =>  to set Attribute value
let hi = document.querySelector(".box");
console.log(hi.attributes.class.value);
console.log(hi.getAttribute("class"));
console.log(hi.getAttribute("title"));

hi.setAttribute("class","random");// this means now class="random". this wil replace the previous class name

console.log(hi.attributes.class.value);
console.log(hi.getAttribute("class"));

hi.setAttribute("class", `${classValue} random`)//now the new class name will be added instand od of replace the previous class name
console.log(hi.attributes.class.value);
console.log(hi.getAttribute("class"));