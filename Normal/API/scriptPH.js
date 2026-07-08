fetch("https://jsonplaceholder.typicode.com/users")
com
.then(res => res.json())
.then(data => console.log(data));



const loadData = async() => {
const res = await fetch('https://jsonplaceholder.typicode.com/users');
const data = res.json();
return data;}

LocalData().then(data => console.log(data));

//