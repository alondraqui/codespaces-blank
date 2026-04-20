// Select elements
const colorBox = document.getElementById("colorBox");
const colors = document.querySelectorAll(".color");
const resetBtn = document.getElementById("resetBtn");

// Add click event to each color
colors.forEach(color => {
    color.addEventListener("click", () => {
        const selectedColor = color.getAttribute("data-color");
        colorBox.style.backgroundColor = selectedColor;
    });
});

// Reset button functionality
resetBtn.addEventListener("click", () => {
    colorBox.style.backgroundColor = "#ffffff";
});