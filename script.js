// Variable to store the click count
let clickCount = 0;

// Function to handle the button click logic
function countClicks() {
    clickCount = clickCount + 1;
    
    // Logging to the console (developer view)
    console.log("Current click count: " + clickCount);
    
    // Updating the UI text
    document.getElementById("counter-label").innerText = "Total Clicks: " + clickCount;
}