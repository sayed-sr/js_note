// 🔹 1. Mouse Events
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    console.log("Button clicked");
});

// Output (on click):
// Button clicked

// 🔹 2. Keyboard Events
document.addEventListener("keydown", (event) => {
    console.log(event.key);
});

// Output (when pressing A):
// a

// 🔹 3. Form / Input Events
const input = document.getElementById("name");

input.addEventListener("input", () => {
    console.log("Typing...");
});

// Output (each key press):
// Typing...

// 🔹 4. Clipboard Events
document.addEventListener("copy", () => {
    console.log("Content copied");
});

// Output (on Ctrl + C):
// Content copied

// 🔹 5. Drag & Drop Events
const box = document.getElementById("box");

box.addEventListener("dragstart", () => {
    console.log("Dragging started");
});

// Output:
// Dragging started

// 🔹 6. Touch Events (Mobile)
document.addEventListener("touchstart", () => {
    console.log("Touch started");
});

// Output (touch screen):
// Touch started

// 🔹 7. Pointer Events (Modern)
const area = document.getElementById("area");

area.addEventListener("pointerdown", () => {
    console.log("Pointer pressed");
});

// Output:
// Pointer pressed

// 🔹 8. Window / Document Events
document.addEventListener("DOMContentLoaded", () => {
    console.log("HTML loaded");
});

// Output:
// HTML loaded

// 🔹 9. Media Events (Audio / Video)
const video = document.getElementById("video");

video.addEventListener("play", () => {
    console.log("Video started");
});

// Output:
// Video started

// 🔹 10. Animation Events (CSS Animation)
const box = document.getElementById("animBox");

box.addEventListener("animationend", () => {
    console.log("Animation finished");
});

// Output:
// Animation finished

// 🔹 11. Transition Events (CSS Transition)
const div = document.getElementById("transitionBox");

div.addEventListener("transitionend", () => {
    console.log("Transition ended");
});

// Output:
// Transition ended

// 🔹 12. Other Events
window.addEventListener("hashchange", () => {
    console.log("URL hash changed");
});

// Output (URL changes to #about):
// URL hash changed
