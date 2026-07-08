// 1 Creating Date Objects
let now = new Date();
console.log(now);
// Output: current date and time

let d = new Date("2025-01-01");
console.log(d);
// Output: Wed Jan 01 2025 ...

let custom = new Date(2025, 0, 1); // Month is 0-based (0 = January)
console.log(custom);
// Output: Wed Jan 01 2025 ...

// 2 Getting Date Components
let date = new Date();

console.log(date.getFullYear());
// Output: 2026 (example)

console.log(date.getMonth());
// Output: 0–11

console.log(date.getDate());
// Output: day of month (1–31)

console.log(date.getDay());
// Output: day of week (0=Sunday)

// 3 Getting Time Components
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());
console.log(date.getMilliseconds());

// 4 Timestamps (Very Important)
let timestamp = Date.now();
console.log(timestamp);
// Output: milliseconds since Jan 1, 1970


// Compare times:

let start = Date.now();
// some code here
let end = Date.now();

console.log(end - start);
// Output: execution time in ms

// 5 Formatting Dates
let d = new Date();

console.log(d.toDateString());
// Output: Mon Jan 22 2026

console.log(d.toTimeString());
// Output: 15:30:45 GMT+0600 ...

console.log(d.toISOString());
// Output: 2026-01-22T09:30:45.000Z

// 6 Setting Date & Time
let d = new Date();

d.setFullYear(2030);
d.setMonth(5);   // June
d.setDate(10);

console.log(d);
// Output: Tue Jun 10 2030 ...
