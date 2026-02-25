// 1. Configuration & Data
let timeLeft = 10; // Reset to 10s as per original requirement
const correctAnswers = { 
    q1: "b", 
    q2: "a", 
    q3: "b", 
    q4: "b", 
    q5: "a" 
}; 

const timerElement = document.getElementById("timer");
const warningElement = document.getElementById("warning-msg");
const quizForm = document.getElementById("quiz-form");
const submitBtn = document.getElementById("submit-btn");
const resultCard = document.getElementById("result-card"); // Select the result container

// 2. Start the Countdown Timer
const countdown = setInterval(() => {
    timeLeft--;
    timerElement.textContent = timeLeft;

    // Requirement: Display message when only 5 seconds remain
    if (timeLeft === 5) {
        warningElement.textContent = "Only 5 seconds remaining!";
        warningElement.style.color = "#ff4757"; 
        warningElement.style.fontWeight = "bold";
    }

    // Requirement: Automatically submit when timer reaches zero
    if (timeLeft <= 0) {
        clearInterval(countdown);
        submitQuiz(); 
    }
}, 1000);

// 3. Submission Logic
function submitQuiz(event) {
    if (event) event.preventDefault(); 
    
    clearInterval(countdown); 
    
    let score = 0;
    const formData = new FormData(quizForm);

    // Calculate score
    for (let i = 1; i <= 5; i++) {
        const userAnswer = formData.get(`q${i}`);
        if (userAnswer === correctAnswers[`q${i}`]) {
            score++;
        }
    }

    displayResults(score);
    disableOptions();
}

// 4. DOM Manipulation
function disableOptions() {
    // Requirement: Disable all inputs using the 'disabled' property
    const inputs = quizForm.querySelectorAll("input");
    inputs.forEach(input => {
        input.disabled = true; 
    });
    submitBtn.disabled = true;
    submitBtn.style.display = "none"; // Hide submit button after finish
}

function displayResults(score) {
    const totalQuestions = Object.keys(correctAnswers).length;
    const scoreDisplay = document.getElementById("score-display");
    
    // Requirement: Display final score
    scoreDisplay.textContent = `Final Score: ${score} / ${totalQuestions}`;
    
    // UI Update: Reveal the result card and clear warning
    resultCard.classList.remove("hidden"); 
    warningElement.textContent = "Quiz Completed!";
    warningElement.style.color = "#2ed573";
}

// Event Listener for Manual Submit
quizForm.addEventListener("submit", submitQuiz);
