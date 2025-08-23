const toggleIngredients = document.getElementById("toggleIngredients");
const ingredients = document.getElementById("ingredients");
const toggleSteps = document.getElementById("toggleSteps");
const steps = document.getElementById("steps");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const timerDisplay = document.getElementById("timer");

let currentStep = 0;
let timer;
let totalTime = 45 * 60; // 45 mins in seconds

toggleIngredients.addEventListener("click", () => {
    ingredients.classList.toggle("hidden");
    toggleIngredients.textContent = ingredients.classList.contains("hidden")
        ? "Show Ingredients" : "Hide Ingredients";
});

toggleSteps.addEventListener("click", () => {
    steps.classList.toggle("hidden");
    toggleSteps.textContent = steps.classList.contains("hidden")
        ? "Show Steps" : "Hide Steps";
});

startBtn.addEventListener("click", () => {
    currentStep = 0;
    highlightStep();
    startBtn.disabled = true;
    nextBtn.disabled = false;
    startTimer();
});

nextBtn.addEventListener("click", () => {
    currentStep++;
    highlightStep();
});

function highlightStep() {
    const stepItems = steps.querySelectorAll("li");
    stepItems.forEach((step, index) => {
        step.style.background = index === currentStep ? "#d1c4e9" : "transparent";
    });

    // Update progress bar
    const progress = ((currentStep + 1) / stepItems.length) * 100;
    progressBar.style.width = progress + "%";

    if (currentStep >= stepItems.length - 1) {
        nextBtn.disabled = true;
    }
}

// Bonus: Countdown Timer
function startTimer() {
    clearInterval(timer);
    let timeLeft = totalTime;

    timer = setInterval(() => {
        let mins = Math.floor(timeLeft / 60);
        let secs = timeLeft % 60;
        timerDisplay.textContent = `⏳ Time left: ${mins}:${secs < 10 ? "0" : ""}${secs}`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            timerDisplay.textContent = "✅ Done!";
        }
        timeLeft--;
    }, 1000);
}