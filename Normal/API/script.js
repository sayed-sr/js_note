async function fetchData1() {
let response = await fetch('https://newsapi.org/v2/everything?q=tesla&from=2025-08-19&sortBy=publishedAt&apiKey=18918be0d0604f6aab85566f947dd1ab');
console.log(response);
console.log(await response.json()); //we use this to get the info in array
}
// key =>  18918be0d0604f6aab85566f947dd1ab
fetchData1()



let place = "London";
async function fetchData2() {
let response = await fetch(`http://api.weatherapi.com/v1/current.json?key=f0a8bb594db94d9484472235252006&q=${place}&aqi=yes`);
console.log(response);
console.log(await response.json()); //we use this to get the info in array
}

fetchData2()




