function sum(...arr){
console.log(arr)

let sum = arr.reduce((acc, cur) => {
return acc + cur
})
return sum;


}
let output = sum(1,2,3, 4, 5, 6, 7, 8, 99);// We can pass as many elements as we want
console.log(output);


// Destructuring array

let arr = ["manas", "muskan", "mehek", "roky"];

// without rest
let [user1, user2, user3] = arr;
console.log(user1, user2, user3)

// with rest
let [user4, ...otherUsers1]=arr;
console.log(user4)
console.log(otherUsers1)
// or 
let [first, second, third, ...otherUsers2] = arr;
console.log(first)
console.log(second)
console.log(third)
console.log(otherUsers2)


// Destructuring object
let obj = {
name: 'manas',
age:21,
city: "saver"
}

// without rest
let name1 = obj.name;
console.log(name1);

// using rest
let {name, age, ...other} = obj // Here we have to use the same key name in the object
console.log(name);
console.log(age);
console.log(other);