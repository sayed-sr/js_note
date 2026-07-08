let decBtn = document.querySelector(".decBtn");
let incBtn = document.querySelector(".incBtn");
let counter = document.querySelector(".counter");

// convert text inside <span> into a number
let count = parseInt(counter.textContent);

// increase
incBtn.addEventListener("click", () => {
    count++;
    counter.textContent = count;
});

// decrease but not below 0
decBtn.addEventListener("click", () => {
    if (count > 0) {
        count--;
        counter.textContent = count;
    }
});
