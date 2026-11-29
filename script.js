// Get HTML elements
const counterDisplay = document.getElementById("counter");

const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

// Initialize counter
let count = 0;

// Update counter display
function updateCounter() {
    counterDisplay.textContent = count;
}

// Increment counter
incrementBtn.addEventListener("click", function () {
    count++;
    updateCounter();
});

// Decrement counter
decrementBtn.addEventListener("click", function () {
    count--;
    updateCounter();
});

// Reset counter
resetBtn.addEventListener("click", function () {
    count = 0;
    updateCounter();
});