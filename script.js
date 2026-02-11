document.addEventListener("DOMContentLoaded", () => {
    const boxContainer = document.getElementById("box-container");
    const newBoxButton = document.getElementById("new-box-button");
    const colorForm = document.getElementById("color-form");
    const colorInput = document.getElementById("color-input");

    let currentColor = null;  // Last selected color
    let boxCounter = 0;       // Unique ID counter for boxes

    // Function to create and add a new box
    const createBox = () => {
        const box = document.createElement("div");
        box.dataset.boxId = boxCounter;             // Store unique ID
        box.textContent = `Box ${boxCounter}`;      // Show ID in text
        box.className = "box";                       // Apply CSS class
        box.style.backgroundColor = currentColor;   // Apply selected color
        boxContainer.appendChild(box);              // Add to container

        boxCounter++; // Increment for next box
    };

    // Handle color form submission
    colorForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const newColor = colorInput.value.trim();
        if (!newColor) return;

        document.querySelectorAll(".box").forEach(box => {
            box.style.backgroundColor = newColor;   // Update all boxes
        });

        currentColor = newColor;                    // Save new color
        colorInput.value = "";                       // Clear input
    });

    // Add a new box on button click
    newBoxButton.addEventListener("click", createBox);

    // Remove a box on double-click
    document.addEventListener("dblclick", (e) => {
        if (e.target.classList.contains("box")) {
            e.target.remove();
        }
    });

    // Show mouse coordinates when hovering over a box
    document.addEventListener("mouseover", (e) => {
        if (e.target.classList.contains("box")) {
            e.target.textContent = `x: ${e.pageX}, y: ${e.pageY}`;
        }
    });

    // Restore original box text when mouse leaves
    document.addEventListener("mouseout", (e) => {
        if (e.target.classList.contains("box")) {
            e.target.textContent = `Box ${e.target.dataset.boxId}`;
        }
    });

    // Add a box when pressing "n" (ignoring the color input field)
    window.addEventListener("keydown", (e) => {
        if (e.target.id === "color-input") return;
        if (e.key.toLowerCase() === "n") createBox();
    });
});
