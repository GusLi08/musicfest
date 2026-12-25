// nav.js
// Toggle the menu when the button is clicked

const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", function () {
    // Show the menu when it's open
    if (menu.className === "main-nav") {
        menu.className = "main-nav open";
    } else {
        menu.className = "main-nav";
    }
});
