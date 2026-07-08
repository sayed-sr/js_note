console.log("task 1");


setTimeout(()=>{
console.log("async task");// wait for 4 secc to see this output
}, 4000);

console.log("task 3");
console.log("task 4");
  

setTimeout(()=>{
console.log("Async task 1");// wait for 5 secc to see this output
}, 5000);


setTimeout(()=>{
console.log("Async task 2");// wait for 4 secc to see this output
}, 4000);


setTimeout(()=>{
console.log("Async task 3");// wait for 6 secc to see this output
}, 6000);


