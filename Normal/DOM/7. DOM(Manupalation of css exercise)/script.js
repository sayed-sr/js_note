let button = document.querySelector("button");
let body = document.querySelector("body");

button.addEventListener('click', () => {
    if (body.style.backgroundColor === "black") {
        body.style.backgroundColor = "white";
        body.style.color = "black";
    } else {
        body.style.backgroundColor = "black";
        body.style.color = "white";
    }
});



//or
let theme = 'light'
button.addEventListener('click', () => {
if (theme === 'light') {
body.style.backgroundColor = 'black'
body.style.color = 'white'
theme =  'black'
} else {
body.style.backgroundColor = 'white'
body.style.color = 'black'
theme = 'light'
}
})





// or with css calss

//number 3
// button.addEventListener('click', () => {
// if (body.className === 'light') {
// body.className = 'dark'
// } else {
// body.className = 'light'
// }
// })



//with toggle
//for this we will need the css dark class from the css section
// button.addEventListener('click', () => {
// body.classList.toggle('dark')
// })