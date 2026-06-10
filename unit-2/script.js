const timeElement = document.getElementById("time");
const dateElement = document.getElementById("date");
const toggleBtn = document.getElementById("toggle-btn");

let is24Hour = false;

function updateTime() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes().toString().padStart(2, "0");
    let seconds = now.getSeconds().toString().padStart(2, "0");

    let period = "";

    if (!is24Hour) {
        period = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12;
    }

    timeElement.textContent = hours + ":" + minutes + ":" + seconds;
    // Date
    let day = now.getDate().toString().padStart(2, "0");
    let month = (now.getMonth() + 1).toString().padStart(2, "0");
    let year = now.getFullYear();

    dateElement.textContent = day + "/" + month + "/" + year;
}

// Toggle button
toggleBtn.addEventListener("click", function () {
    is24Hour = !is24Hour;

    if (is24Hour) {
        toggleBtn.textContent = "Switch to 12-hour format";
    } else {
        toggleBtn.textContent = "Switch to 24-hour format";
    }

    updateTime();
});

// Run clock
setInterval(updateTime, 1000);
updateTime();
