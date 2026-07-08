
// Basic destructuring
// let arr = [1,2,3, 'manas', false];
// let [first, second, third] = arr;
// console.log(first)      //  1
// console.log(second)     //  2
// console.log(third)      //  4



// default values
// let [a, b, c, d=0] = [5, 10, 15, 20]
// console.log(a, b, c, d);



// skip items
// let[ , ,C, ,e] = [1,2,3,4,5]
// console.log(c,e);         // 3 5




//swaping
// let a = 5 b=10;
//  [a, b] = [b, a];
// console.log(a,b);  //10 5



// Nested array

//1st way
// let [a,,,d]= [1, 2, 3, [5, 6]];
// let [x,y] = d;
// console.log(a);
// console.log(d);
// console.log(x,y);

//2nd way
let [a ,,,[x,y]]= [1, 2, 3, [5, 6]]
console.log(a);
console.log(x,y);