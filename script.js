
// Updates the dashboard clock

function updateClock() {

    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }

}


// Run once immediately

updateClock();


// Update the clock every second

setInterval(updateClock, 1000);
