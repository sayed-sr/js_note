let firstName = "Manas";
let middleName = "Kumar";
let lastName = "Lal";

let fullName = firstName +" "+ middleName+" " + lastName;
console.log(fullName);

let fullName2 = `${firstName} ${middleName} ${lastName}`
console.log(fullName2);

console.log(`My name is ${fullName}`);



let strx = "school4u"
str2= "school\n4u" //10
str3 = "Hello \\n beta"
str4 = "Hello \" beta"
console.log(strx, strx.length)
console.log(str2, str2.length)
console.log(str3, str3.length)
console.log(str4, str4.length)


//Strings are immutable in js, we cannot change the original string

let stri = "hello world"
console.log(stri[1])
console.log(stri[5])
console.log(stri[7])
stri[7] = "u";
console.log(stri) // hello world


for(let ch of stri){
console.log(ch)
}
for(let key in stri){
console.log(key)
}

let str5 ="";
for(let ch of stri) {
str5 = str5 + ch + " ";
}
console.log(str5);


//Properties & Methods 
let str = "  JavaScript is fun!  ";  

// ---------- Properties ----------
console.log(str.length); // 22 → tells how many characters are in a string (including spaces)

// ---------- Methods ----------
console.log(str.toUpperCase()); // "  JAVASCRIPT IS FUN!  " → converts every letter to uppercase
console.log(str.toLowerCase()); // "  javascript is fun!  " → converts every letter to lowercase

console.log(str.trim()); // "JavaScript is fun!" → removes leading & trailing whitespaces

let str6 = " Let's learn!";
console.log(str.concat(str6)); // "  JavaScript is fun!   Let's learn!" → joins str with str2

console.log(str.includes("fun")); // true → checks if "fun" is inside str
console.log(str.includes("Python")); // false → "Python" is not inside str

console.log(str.indexOf("is")); // 13 → gives the index of first "is"
console.log(str.indexOf("Python")); // -1 → not found

console.log(str.charAt(2)); // "J" → gives character at index 2 (remember spaces count as indexes too)

console.log(str.replace("fun", "awesome")); 
// "  JavaScript is awesome!  " → replaces first match

console.log("apple apple".replaceAll("apple", "banana")); 
// "banana banana" → replaces all matches

console.log(str.slice(2, 12)); 
// "JavaScript" → cuts from index 2 to 11 (end index not included)

console.log("red,green,blue".split(",")); 
// ["red", "green", "blue"] → splits into array using "," as separator
