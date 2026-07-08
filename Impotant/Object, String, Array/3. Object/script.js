// object is mutable

let car = {
brand: "lamborgini",
color: "red",
maxSpeed: 180,
"full name": "sayed",
stop:()=>{
console.log("stopping the car...")
},
start: function(){
console.log("starting the car...")
}
}
console.log(car);


// 1st way to call. it is called dot notation
console.log (car.brand);
car.start();
car.stop();


// 2nd way to call. it is called bracket notation
// in this notation we can use variable and it is more usefull then 1st way

let test = "full name";
// we can do this cz the  key is in " ". this " " also takes string as well

console.log (car["brand"]);

car["start"]();

console.log(car[test]);







// this methos is not recomend to use
let obj1 =new Object({
name: "manas"
})


// this method is recommend to use
let obj2 ={
falna: "laskjdf",
dhikna: "ldkjfldsf"
}


obj1.age = 19
obj2.gamma ="something"
console.log(obj1)
console.log(obj2)






let obj3 = {
name: "alpha",

// greet: ()=>{    this will not work 
// console.log(`Hello i am ${name}`)
// },

greet: function(){
console.log(`Hello i am ${this.name}`)
},


}
obj3.greet();











let obj = { a: 1, b: 2, c: 3 };

// Object.keys(obj)
// Does NOT change object → returns array of keys
console.log(Object.keys(obj)); // ['a', 'b', 'c']

// Object.values(obj)
// Does NOT change object → returns array of values
console.log(Object.values(obj)); // [1, 2, 3]

// Object.entries(obj)
// Does NOT change object → returns array of [key, value]
console.log(Object.entries(obj)); // [['a', 1], ['b', 2], ['c', 3]]

// Object.assign(target, source)
// Modifies target → returns modified target
let target = { x: 10 };
let source = { y: 20 };
console.log(Object.assign(target, source)); // { x: 10, y: 20 }
console.log(target); // target changed

// Object.freeze(obj)
// Locks object (no add/remove/change) → returns frozen object
let frozen = Object.freeze({ p: 5 });
frozen.p = 100; // ❌ ignored
console.log(frozen); // { p: 5 }

// Object.seal(obj)
// Locks structure (no add/remove) but values can be updated
let sealed = Object.seal({ q: 7 });
sealed.q = 70; // ✅ allowed
sealed.newProp = 99; // ❌ not allowed
console.log(sealed); // { q: 70 }

// obj.hasOwnProperty(key)
// Checks if property exists in object itself → true/false
console.log(obj.hasOwnProperty('a')); // true
console.log(obj.hasOwnProperty('z')); // false

// Object.create(proto)
// Creates new object with given prototype
let proto = { greet: function() { return "hi"; } };
let newObj = Object.create(proto);
console.log(newObj.greet()); // "hi"

// Object.defineProperty(obj, key, descriptor)
// Adds/changes a property with specific settings (writable, enumerable, etc.)
let defined = {};
Object.defineProperty(defined, "age", { value: 25, writable: false });
console.log(defined.age); // 25
defined.age = 30; // ❌ ignored (not writable)
console.log(defined.age); // 25

// Object.getOwnPropertyNames(obj)
// Does NOT change object → returns all own property names (keys)
console.log(Object.getOwnPropertyNames(obj)); // ['a','b','c']






