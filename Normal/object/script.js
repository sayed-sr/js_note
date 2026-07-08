// 1. Creating an Object
let person = {  //Keys are strings (even if written without quotes).
    name: "Shafiqul",
    age: 25,
    isStudent: true
};
 
console.log(person); // Output: { name: "Shafiqul", age: 25, isStudent: true }

    

// 2. Accessing Object Properties
// Dot Notation
console.log(person.name);
// Output: Shafiqul

// Bracket Notation (Dynamic Access)
console.log(person["isStudent"]);
// Output: true

let key = "age";
console.log(person[key]);
// Output: 25


// 3. Modifying & Adding Properties
person.age = 26;           // modify existing property
person.city = "Dhaka";    // add new property

console.log(person);
// Output: { name: "Shafiqul", age: 26, isStudent: true, city: "Dhaka" }

// 4. Deleting Properties
delete person.isStudent;

console.log(person);
// Output: { name: "Shafiqul", age: 26, city: "Dhaka" }

// 5. Object Methods (Functions inside Objects)
let user = {
    name: "Alex",
    greet: function () {
        return "Hello " + this.name;
    }
};

console.log(user.greet());
// Output: Hello Alex


// 6. Iterating Over Objects
let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2022
};

for (let key in car) {
    console.log(key, car[key]);
    // Output:
    // brand Toyota
    // model Corolla
    // year 2022
}

// 7. Object as Reference Type 
let obj1 = { 
    value: 10 
};
let obj2 = obj1;

obj2.value = 20;

console.log(obj1.value);
// Output: 20
// Objects are passed by reference, not by value. Both variables point to the same memory reference.

// 8. Comparing Objects
let a = { x: 1 };
let b = { x: 1 };

console.log(a == b);  
// Output: false

console.log(a === b); 
// Output: false
// Objects, Array, Functions are compared by reference, not by content/value.

// “Do both variables point to the same object in memory?” => Answer: ❌ No → false
// a  ──►  memory_location_1  { x: 1 }
// b  ──►  memory_location_2  { x: 1 }
// Two different objects
// Two different memory references
 


// 9. Object Destructuring  =>Extracts properties into variables (clean and readable).
let student = {
    name: "Sara",
    marks: 90
};

let { name, marks } = student;

console.log(name);
// Output: Sara

console.log(marks);
// Output: 90
// 

// 10. Object with Nested Data
let company = {
    name: "TechCorp",
    address: {
        city: "Dhaka",
        zip: 1207
    }
};

console.log(company.address.city);
// Output: Dhaka



// ======================================================================================================================================

// 1. Object.keys(obj)
let obj = { a: 1, b: 2, c: 3 };
console.log(Object.keys(obj));
// Output: ['a', 'b', 'c']
Object.keys(obj).length;
// Output: 3



//2. Object.values(obj)
console.log(Object.values(obj));
// Output: [1, 2, 3]




//3. Object.entries(obj)
console.log(Object.entries(obj));
// Output: [['a',1], ['b',2], ['c',3]]



// =============================================================

//4. Object.freeze(obj)
let frozen = Object.freeze({ p: 5 });

frozen.p = 100; // ❌ ignored
console.log(frozen);
// Output: { p: 5 }




//5. Object.seal(obj)
let sealed = Object.seal({ q: 7 });

sealed.q = 70;       // ✅ allowed
sealed.newProp = 99; // ❌ ignored

console.log(sealed);
// Output: { q: 70 }


// | Feature         | freeze   | seal |
// | --------------- | -------- | ---- |
// | Add property    | ❌      | ❌    |
// | Delete property | ❌      | ❌    |
// | Modify value    | ❌      | ✅    |
// ================================================================





// 6. obj.hasOwnProperty(key)
console.log(obj.hasOwnProperty("a"));
// Output: true
console.log(obj.hasOwnProperty("z"));
// Output: false





// =====================================================================

// 1. Object.assign() → Copy / merge objects (shallow copy)
let obj1 = { a: 1 };
let obj2 = { b: 2 };

let result = Object.assign({}, obj1, obj2);

console.log(result);
// Output: { a: 1, b: 2 }

// {} ensures a new object is created
// Without {}, obj1 would be modified

// 2. Spread Operator with Objects (...) → Modern & preferred
let user = { name: "Alex", age: 25 };
let copyUser = { ...user };
copyUser.age = 30;

console.log(user.age);
// Output: 25
console.log(copyUser.age);
// Output: 30
// ✔ Cleaner than Object.assign()

//3. Checking Property Existence (in operator)
let person = { name: "Sara", age: 22 };

console.log("name" in person);
// Output: true
console.log("city" in person);
// Output: false

//4. Optional Chaining (?.) → Prevent runtime errors
let user = {
    profile: {
        email: "test@mail.com"
    }
};

console.log(user.profile?.email);
// Output: test@mail.com

console.log(user.address?.city);
// Output: undefined (NO error)
// Without optional chaining, accessing user.address.city would throw an error


//5. Shallow copy and deep copy
// Original object
let original = {
    name: "Alex",
    address: {
        city: "Dhaka"
    }
};

// ================= SHALLOW COPY =================
let shallowCopy = { ...original };

// Change nested property
shallowCopy.address.city = "Chittagong";

console.log(original.address.city);
// Output: Chittagong  ❌ (changed)
// Reason: nested object is shared (same memory reference)


// ================= DEEP COPY =================
let deepCopy = JSON.parse(JSON.stringify(original));

// Change nested property
deepCopy.address.city = "Sylhet";

console.log(original.address.city);
// Output: Chittagong  ✅ (unchanged)

console.log(deepCopy.address.city);
// Output: Sylhet
// Reason: nested object is copied (different memory reference)