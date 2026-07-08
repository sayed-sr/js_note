// We are using this because if we copy directly and then if we push anything in the copy array the real array will be changed also but if spread then we make a copy then if we push anything in the copy the real array won't be changed

let arr1 = [1,2,3,4,5];
let newArr1 = [...arr1,6,7,8,];

console.log(arr1);
console.log(...arr1);
console.log(newArr1);

let arr2 = [1,2,3];
let copyArr = arr2; //this is shallow copy
copyArr.push(5);
console.log(copyArr)
console.log(arr2);




let str1 ='Manas Kumar Lal';
console.log(...str1);
let arr3 = [...str1];
console.log(arr3);




// function call
let users = ['manas', 'muskan','mehek'];
function consoleThreeUsers
(user1, user2, user3) {
console.log(user1)
console.log(user2)
console.log(user3)
}
console.log(...users);
consoleThreeUsers('manas','muskan', 'mehek')
consoleThreeUsers(...users)



// object 
let obj = {
name: 'Manas',
age: 21,
passion: 'bkaiti',
city: 'bhagalpur',
}
let objCopy = {...obj}
objCopy.name = 'muskan'

console.log(objCopy);
console.log(obj);


// We can also change the value by the key
let objCopy2 = {
...obj,
age:22,
passion: 'teaching',
}
console.log(objCopy2);
