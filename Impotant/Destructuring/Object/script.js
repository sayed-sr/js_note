let person = {
name:'Manas Kumar Lal',
streetAddress: 'tanti bazar road',
isMarried: false,

address:{ 
city:'bhagalpur',
pincode:812004,
}
}

// this
// let name = person.name;
// let add = person.streetAddress;
// let isMarried = person.isMarried

// or this 
// let {} = person;
let { isMarried, name, streetAddress,address:{pincode}} = person;




console.log(name);
console.log(streetAddress);
console.log(isMarried);

console.log(person.address.pincode)
console.log(pincode)


//  using rest
// let obj = {
// name: 'manas',
// age: 21,
// city: 'bhagalpur',
// isMarried: false,
//           }
// let { name, age, ...others } = obj;
// console.log(name, age, others)



//default value

// let {name, age=18} = {
// name: 'manas',
// age: 21,
// }
// console.log(name, age);  // manas 21


//rename variable

// let (name: fullName) = {
// name:'Manas Kumar Lal'
// }
//  console.log(fullName);     //Manas Kumar Lal



//  nested object
let obj = {
name:'manas kumar lal',
age: 21,
 address:{
city: 'bhagalpur',
 pin: 812004,
 arr: [1, 2, 3, 4, 5]
}
}

let {
name: fullName,
age,
address:{pin : code , arr : [a,b]},
} = obj;


// let [a,b] = arr; this will also work 


console.log(fullName);
console.log(age);
// console.log(pin); // science this is renamed thats why we cannot use this name if we didn't use this pin : code  then this will work => console.log(pin);
console.log(code); 
// console.log(arr);
console.log(a,b);






//  array in function parameter
function sum([a, b]){
console.log(a + b);
}
 let a1 = 10 , b1 = 5
let arr = [10, 5]
sum(arr);    //15


//  obj in function parameter
function greet({name1, age}) {
console.log(`hello ${name1}, your age is ${age}`)
}

let obj1 = {
name: 'manas kumar lal',
age:21,
}

greet(obj1);