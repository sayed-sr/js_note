

//here 1st get the promice then the task is running 
//cz fetch () returns a promice
let res =  fetch('https://jsonplaceholder.typicode.com/comments?postId=1');
console.log(res);


console.log("hello");
console.log("some imp task");





// here if we do not get the data then the task will run and when we gat the data then it will run 

//for that we need to use  await keyword. and we can use await keyword inside a async function

async function data(){
    let res2 = await fetch('https://jsonplaceholder.typicode.com/comments?postId=1');
console.log(res2);


console.log(await res2.json());// to see the output in json format
}

data();

console.log("hello_2");
console.log("some imp task_2");