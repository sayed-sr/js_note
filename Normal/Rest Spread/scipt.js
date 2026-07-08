// 1. What is the Spread Operator?
// ...


// 2. Spread with Arrays 
let arr1 = [1, 2, 3];
let arr2 = [...arr1];

arr2.push(4);

console.log(arr1);
// Output: [1, 2, 3]

console.log(arr2);
// Output: [1, 2, 3, 4]


// 3.Merge Arrays
let a = [1, 2];
let b = [3, 4];

let merged = [...a, ...b];

console.log(merged);
// Output: [1, 2, 3, 4]

// 4.Insert Values in Between
let nums = [1, 4];
let result = [1, 2, 3, ...nums];

console.log(result);
// Output: [1, 2, 3, 1, 4]

// 5. Spread with Objects
let obj1 = { x: 10, y: 20 };
let obj2 = { ...obj1 };

obj2.x = 100;

console.log(obj1);
// Output: { x: 10, y: 20 }

console.log(obj2);
// Output: { x: 100, y: 20 }


// Shallow copy (nested objects still shared)

// 6. Merge Objects
let a = { x: 1 };
let b = { y: 2 };

let merged = { ...a, ...b };

console.log(merged);
// Output: { x: 1, y: 2 }

// 7.Overwrite Properties (Order Matters)
let a = { x: 1 };
let b = { x: 100, y: 2 };

let result = { ...a, ...b };

console.log(result);
// Output: { x: 100, y: 2 }

// 8.. Spread in Function Calls
// Pass Array as Arguments
function add(a, b, c) {
    return a + b + c;
}

let nums = [1, 2, 3];

console.log(add(...nums));
// Output: 6


// 9. Spread with Strings
let chars = [..."JS"];

console.log(chars);
// Output: ['J', 'S']




// 10. Spread vs Reference Copy (Important)
let obj1 = { a: 1 };
let obj2 = obj1;      // reference copy
let obj3 = { ...obj1 }; // value copy (shallow)

obj2.a = 99;

console.log(obj1.a);
// Output: 99

console.log(obj3.a);
// Output: 1

// 11. Spread is Shallow (Very Important)
let original = {
    a: 1,
    nested: { x: 10 }
};

let copy = { ...original };

copy.nested.x = 99;

console.log(original.nested.x);
// Output: 99


// Spread only copies one level
// Nested objects still share references

// 12. Spread vs Object.assign
let a = { x: 1 };
let b = { y: 2 };

let c1 = Object.assign({}, a, b);
let c2 = { ...a, ...b };

console.log(c1);
// Output: { x: 1, y: 2 }

console.log(c2);
// Output: { x: 1, y: 2 }




// 13. When NOT to Use Spread => Deep cloning ❌