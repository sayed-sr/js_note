//1. for Loop
for (let i = 0; i < 5; i++) {
    console.log(i);  // Output: 0 1 2 3 4 (each on a new line)
}


//2. while Loop
let j = 0;

while (j < 3) {
    console.log(j); // Output: 0 1 2
    j++;
}




//3. do-while Loop
let k = 0;

do {
    console.log(k); // Output: 0 1 2
    k++;
} while (k < 3);
// Executes the loop at least once, even if the condition is false.


//4. for…in Loop (Objects & Arrays) =>Loops through keys/indexes

// Array example
let arr1 = ["a", "b", "c"];
for (let index in arr1) {
    console.log(index); 
    // Output: 0 1 2
    console.log(arr1[index]); 
    // Output: a b c
}

// Object example
let person = {
    name: "Shafiqul", 
    age: 25
};
for (let key in person) {
    console.log(key, person[key]); 
    // Output: name Shafiqul
    //         age 25
}

// for…in → keys or indexes, not values directly.



//5. for…of Loop (Arrays, Strings, Maps, Sets)=> Loops through values directly.

let arr2 = ["x", "y", "z"];

for (let value of arr2) {
    console.log(value); 
    // Output: x y z
}

// String example
for (let char of "JS") {
    console.log(char); 
    // Output: J S
    //see carfully it is printing one char at a time
}

// Cannot be used directly on objects (use for…in for objects).


// 6. Breaking & Continuing
for (let i = 0; i < 5; i++) {
    if (i === 3) break;   // stop the loop
    console.log(i);       // Output: 0 1 2
}

for (let i = 0; i < 5; i++) {
    if (i === 2) continue; // skip this iteration
    console.log(i);        // Output: 0 1 3 4
}
