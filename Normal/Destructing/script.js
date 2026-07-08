// 1. Array Destructuring
let numbers = [10, 20, 30];

// Extract into variables
let [a, b, c] = numbers;

console.log(a, b, c);
// Output: 10 20 30



// 2. Skipping Values
let [x, , y] = numbers;

console.log(x, y);
// Output: 10 30


// 3. Using Rest with Array Destructuring
let [first, ...rest] = numbers;

console.log(first);
// Output: 10

console.log(rest);
// Output: [20, 30]




//4. Default Values
let [p, q, r, s = 100] = numbers;

console.log(s);
// Output: 100

//5. skip items
let[ , ,C, ,e] = [1,2,3,4,5]
 console.log(c,e);         // 3 5


//6. swaping
// let a = 5 b=10;
 [a, b] = [b, a];
 console.log(a,b);  //10 5



// 7. Nested array

//1st way
let [a,,,d]= [1, 2, 3, [5, 6]];
let [x,y] = d;
console.log(a); // 1
console.log(d); // [5, 6]
console.log(x,y); // 5 6



// ===================================================================

// 1. Object Destructuring
let person = {
    name: "Shafiqul",
    age: 25,
    city: "Dhaka"
};

// Extract values into variables
let { name, age, city } = person;

console.log(name, age, city);
// Output: Shafiqul 25 Dhaka


// 2.Rename Variables
let { name: fullName, age: years } = person;

console.log(fullName, years);
// Output: Shafiqul 25


// 3.Default Values in Object Destructuring
let { country = "Bangladesh" } = person;

console.log(country);
// Output: Bangladesh
// If the property doesn't exist, default is used.




// 4. Rest in Object Destructuring
let { name: n, ...others } = person;
console.log(n);
// Output: Shafiqul

console.log(others);
// Output: { age: 25, city: "Dhaka" }



// 5. Nested Object Destructuring
let company = {
    name: "TechCorp",
    address: { city: "Dhaka", zip: 1207 }
};

let { name: compName, address: { city, zip } } = company;

console.log(compName, city, zip);
// Output: TechCorp Dhaka 1207


// 6. Function Parameter Destructuring (Very Useful)
function greet({ name, city }) {
    console.log(`Hello ${name} from ${city}`);
}

greet(person);
// Output: Hello Shafiqul from Dhaka


// 7. Array + Object Combined Destructuring
let arr = [
    { id: 1, name: "A" },
    { id: 2, name: "B" }
];

let [{ name: firstName }, { name: secondName }] = arr;

console.log(firstName, secondName);
// Output: A B