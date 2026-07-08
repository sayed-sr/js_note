// We have to use double quote on both key and value and we cannot use any , at the end
// only data types are accpectable in JSON  => num, str, null, bool, obj, arr
// In object we cannot take a variable name that has space in it but in Jason we can definitely do that


let json1 = {
"name": "manas kumar lal",
"age": 21,
"isMarried": false
}//this in json

let json2 = `{
"name": "manas kumar lal",
"age": 21,
"isMarried": false
}`// now this is string


let json3= JSON.parse(json2);
console.log(json3) // now json2 is agnain a normal JSON

let json4= JSON.stringify(json1);
console.log(json4) // now json2 is agnain is a string




let json =[
   {
    "id": 1,
    "name": "Leanne Graham",
    "username": "Bret",
    "email": "Sincere@april.biz",
    "address": {
      "street": "Kulas Light",
      "suite": "Apt. 556",
      "city": "Gwenborough",
      "zipcode": "92998-3874",
      "geo": {
        "lat": "-37.3159",
        "lng": "81.1496"
      }
    },
    "phone": "1-770-736-8031 x56442",
    "website": "hildegard.org",
    "company": {
      "name": "Romaguera-Crona",
      "catchPhrase": "Multi-layered client-server neural-net",
      "bs": "harness real-time e-markets"
    }
  },
  {
    "id": 2,
    "name": "Ervin Howell",
    "username": "Antonette",
    "email": "Shanna@melissa.tv",
    "address": {
      "street": "Victor Plains",
      "suite": "Suite 879",
      "city": "Wisokyburgh",
      "zipcode": "90566-7771",
      "geo": {
        "lat": "-43.9509",
        "lng": "-34.4618"
      }
    },
    "phone": "010-692-6593 x09125",
    "website": "anastasia.net",
    "company": {
      "name": "Deckow-Crist",
      "catchPhrase": "Proactive didactic contingency",
      "bs": "synergize scalable supply-chains"
    }
  }
]
console.log(json);