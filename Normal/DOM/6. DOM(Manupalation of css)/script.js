let div= document.querySelector("div");



div.setAttribute('style', 'background-color: red;')//this will change the color


//or


div.setAttribute('class','redbg')//this will connect with the css 


//or


div.style.cssText='background-color:blue; font-size:30px'


 //or ****** (important)

//classList => add() remove() contains() remove()

div.classList.add("redbg")
div.classList.add("bluebg")
console.log(div.className)

let hello = div.classList.contains("yellowbg")
console.log(hello)

div.classList.remove("bluebg")
console.log(div.className)

div.classList.toggle("yellobg")
console.log(div.className)

div.classList.toggle("yellobg")
console.log(div.className)