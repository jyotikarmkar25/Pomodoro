let timer = null;
let timeLeft = 25 * 60;
let totalTime = timeLeft;

const timerDisplay = document.getElementById("timer");
const alarm = document.getElementById("alarm");

function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerDisplay.textContent =
        `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// Start
document.getElementById("start").onclick = () => {
    if (!timer) {
        timer = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
            } else {
                clearInterval(timer);
                timer = null;
                alarm.play();
                alert("Time's up!");
            }
        }, 1000);
    }
};

// Pause
document.getElementById("pause").onclick = () => {
    clearInterval(timer);
    timer = null;
};

// Reset
document.getElementById("reset").onclick = () => {
    clearInterval(timer);
    timer = null;
    timeLeft = totalTime;
    updateDisplay();
};

// Work Mode
document.getElementById("work").onclick = () => {
    clearInterval(timer);
    timer = null;
    timeLeft = 25 * 60;
    totalTime = timeLeft;
    updateDisplay();
};

// Break Mode
document.getElementById("break").onclick = () => {
    clearInterval(timer);
    timer = null;
    timeLeft = 5 * 60;
    totalTime = timeLeft;
    updateDisplay();
};

updateDisplay();