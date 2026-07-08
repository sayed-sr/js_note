let a = document.querySelector('h1')
console.log(a);

let b = document.querySelector('h2')
// Accessing HTML
b.innerHTML ="no sorry i love winter" 
console.log(b);

let p =document.querySelector("p");
// Accessing CSS
p.style.backgroundColor="red";
p.style.color="white";
console.log(p);


//Evwent listener
a.addEventListener('click', ()=>{
    a.style.backgroundColor="blue";
})

b.addEventListener('click', ()=>{
   console.log("see it changged");//this output will visible in sonsole
   b.innerHTML="hahahahah";
})


let bu =document.querySelector("button");
bu.addEventListener("click", ()=>
{
    bu.innerHTML="i am clicked";
    p.style.backgroundColor="black";
    p.style.scale="1";
}
);


let off =document.querySelector(".off");
off.addEventListener("click", ()=>
{
   p.style.backgroundColor="red";
   p.style.scale="0.8";
}
);

confirm("Are you hungry?");