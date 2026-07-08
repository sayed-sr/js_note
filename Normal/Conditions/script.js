//if-else
    let marks = 75;

if (marks >= 90) {
    console.log("A+");
} else if (marks >= 75) {
    console.log("A"); // Output: A
} else if (marks >= 60) {
    console.log("B");
} else {
    console.log("Fail");
}


//5. Switch Statement
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday"); // Output: Wednesday
        break;
    default:
        console.log("Invalid day");
}