
// Get HTML elements
const clock = document.getElementById("clock");
const ampm = document.getElementById("ampm");
const date = document.getElementById("date");

// Function to update clock
function updateClock() {

    // Get current date and time
    const now = new Date();

    // Get hours, minutes and seconds
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Determine AM or PM
    let period = hours >= 12 ? "PM" : "AM";

    // Convert 24-hour format into 12-hour format
    hours = hours % 12 || 12;

    // Add zero before single digit numbers
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    // Display current time
    clock.textContent = `${hours}:${minutes}:${seconds}`;

    // Display AM or PM
    ampm.textContent = period;

    // Display current date
    date.textContent = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}

// Update clock immediately
updateClock();

// Update clock every second
setInterval(updateClock, 1000);
