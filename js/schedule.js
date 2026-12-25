// schedule.js
// Filter the schedule by day

const rows = document.querySelectorAll("tbody tr");
const buttons = document.querySelectorAll(".day-filter button");

const btnAll = document.getElementById("btn-all");
const btnDay1 = document.getElementById("btn-day1");
const btnDay2 = document.getElementById("btn-day2");
const btnDay3 = document.getElementById("btn-day3");

// Show rows for the selected days and hide the rest
// day can be "all", "day1", "day2" or "day3"
function showDay(day) {
    for (let i = 0; i < rows.length; i++) {
        if (day === "all" || rows[i].className === day) {
            rows[i].style.display = "table-row";
        } else {
            rows[i].style.display = "none";
        }
    }
}

// Highlights the selected button
function setActive(clickedButton) {
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].className = "";
    }
    clickedButton.className = "active";
}

// Add a click event to each button
btnAll.addEventListener("click", function () {
    showDay("all");
    setActive(btnAll);
});

btnDay1.addEventListener("click", function () {
    showDay("day1");
    setActive(btnDay1);
});

btnDay2.addEventListener("click", function () {
    showDay("day2");
    setActive(btnDay2);
});

btnDay3.addEventListener("click", function () {
    showDay("day3");
    setActive(btnDay3);
});
