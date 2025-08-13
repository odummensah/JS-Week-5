
// JavaScript to manipulate DOM elements
document.addEventListener("DOMContentLoaded", function () {
    // Change heading text
    document.getElementById("main-heading").innerText = "Welcome to Dynamic Page!";
    
    // Change paragraph text
    document.getElementById("description").innerText = "This text has been updated using JavaScript!";
    
    // Button event handlers
    document.getElementById("changeTextBtn").addEventListener("click", function () {
        document.getElementById("message").innerText = "You clicked the Change Text button!";
    });
    
    document.getElementById("toggleColorBtn").addEventListener("click", function () {
        let paragraph = document.getElementById("description");
        paragraph.style.color = paragraph.style.color === "red" ? "black" : "red";
    });
});
