document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("quizForm");
    const resultBox = document.getElementById("resultBox");
    const scoreText = document.getElementById("scoreText");
    const feedback = document.getElementById("feedback");
    const timerDisplay = document.getElementById("timer");

    // Load the sound effects
    const correctSound = new Audio("/static/sounds/correct.mp3");
    const wrongSound = new Audio("/static/sounds/wrong.mp3");
    const timeoutSound = new Audio("/static/sounds/timeout.mp3");
    const clickSound = new Audio("/static/sounds/click.mp3");

    let timeLeft = 30; // seconds
    let timer;

    // Correct answers
    const correctAnswers = {
        q1: "Kpop",
        q2: "Mr Queen",
        q3: "Ramen"
    };

    startTimer();

    function startTimer() {
        timer = setInterval(() => {
            timeLeft--;
            timerDisplay.textContent = `Time Left: ${timeLeft}s`;

            if (timeLeft <= 5) {
                timerDisplay.style.color = "red";
                timerDisplay.style.fontWeight = "bold";
            }

            if (timeLeft === 0) {
                clearInterval(timer);
                timeoutSound.play();
                autoSubmit();
            }
        }, 1000);
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        clickSound.play();
        clearInterval(timer);
        gradeQuiz();
    });

    // If time runs out, calculate overall score
    function autoSubmit() {
        form.classList.add("hidden");
        gradeQuiz(true);
    }

    function gradeQuiz(timeout = false) {
        let score = 0;
        let total = Object.keys(correctAnswers).length;

        for (let key in correctAnswers) {
            let userAnswer = document.querySelector(`input[name="${key}"]:checked`);

            if (userAnswer && userAnswer.value === correctAnswers[key]) {
                score++;
            }
        }

        // Show results
        resultBox.classList.remove("hidden");
        scoreText.textContent = `You scored ${score} out of ${total}!`;

        if (timeout) {
            feedback.textContent = "⏳ Time's up!";
        } else if (score === total) {
            feedback.textContent = "Perfect! You know me so well ";
            correctSound.play();
        } else if (score >= 1) {
            feedback.textContent = "Good try! Try again to improve ";
            wrongSound.play();
        } else {
            feedback.textContent = "Better luck next time ";
            wrongSound.play();
        }
    }
});
