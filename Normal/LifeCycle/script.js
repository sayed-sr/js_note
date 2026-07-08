//7. event.target vs event.currentTarget
parent.addEventListener("click", (event) => {
    console.log(event.target.id);
    // Output: child

    console.log(event.currentTarget.id);
    // Output: parent
});

// 2. Stopping Event Flow
stopPropagation()
child.addEventListener("click", (event) => {
    event.stopPropagation();
    console.log("Child only");
});

// 3. Prevent Default Behavior
let link = document.querySelector("a");

link.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Link click prevented");
});
// Stops browser’s default behavior (navigation, form submit, etc.)




// Example
let parent = document.getElementById("parent");
let child = document.getElementById("child");

parent.addEventListener(
    "click",
    () => console.log("Parent Capturing"),
    true
);

child.addEventListener("click", () => {
    console.log("Child Target");
});

parent.addEventListener("click", () => {
    console.log("Parent Bubbling");
});
