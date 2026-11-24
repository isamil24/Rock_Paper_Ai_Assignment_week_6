// =================================
// RPS ARENA - ROCK PAPER SCISSORS
// =================================

// 1. Choices
const choices = ["rock", "paper", "scissors"];

const emojiByChoice = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

// 2. Game settings
const winningScore = 3;

const score = {
    player: 0,
    computer: 0
};

let gameStarted = false;
let gameOver = false;
let audioContext;

// 3. Helper function
const $ = (id) => document.getElementById(id);

// 4. HTML elements
const playerScoreElement = $("player-score");
const computerScoreElement = $("computer-score");
const roundNumber = $("round-number");
const turnMessage = $("turn-message");

const playerChoiceElement = $("player-choice");
const computerChoiceElement = $("computer-choice");

const playerChoiceName = $("player-choice-name");
const computerChoiceName = $("computer-choice-name");

const resultSection = document.querySelector(".result-section");
const resultTitle = $("result-title");
const resultMessage = $("result-message");

const winnerModal = $("winner-modal");
const winnerTitle = $("winner-title");
const winnerDescription = $("winner-description");
const winnerIcon = $("winner-icon");

const finalPlayerScore = $("final-player-score");
const finalComputerScore = $("final-computer-score");

const choiceButtons = document.querySelectorAll(".choice-btn");
const startButton = $("start-btn");
const restartButton = $("restart-btn");
const playAgainButton = $("play-again-btn");
const leaderboardList = $("leaderboard-list");
const clearLeaderboardButton = $("clear-leaderboard-btn");

const HIGH_SCORE_KEY = "rpsArenaLeaderboard";


// =================================
// 5. LEADERBOARD
// =================================

function loadLeaderboard() {
    try {
        const stored = JSON.parse(
            localStorage.getItem(HIGH_SCORE_KEY) || "[]"
        );

        if (!Array.isArray(stored)) {
            return [];
        }

        return stored.filter(entry =>
            entry &&
            typeof entry.name === "string" &&
            Number.isFinite(entry.score)
        );

    } catch (error) {
        console.warn("Could not read leaderboard:", error);
        return [];
    }
}

function saveLeaderboard(entries) {
    try {
        localStorage.setItem(
            HIGH_SCORE_KEY,
            JSON.stringify(entries.slice(0, 5))
        );

    } catch (error) {
        console.warn("Could not save leaderboard:", error);
    }
}

function renderLeaderboard() {
    const entries = loadLeaderboard();

    leaderboardList.innerHTML = "";

    if (entries.length === 0) {
        const empty = document.createElement("li");

        empty.className = "empty-leaderboard";
        empty.textContent = "No completed games yet.";

        leaderboardList.appendChild(empty);
        return;
    }

    entries.forEach((entry, index) => {

        const row = document.createElement("li");

        const rank = document.createElement("span");
        rank.className = "rank";
        rank.textContent = `#${index + 1}`;

        const name = document.createElement("span");
        name.className = "player-label";
        name.textContent = entry.name;

        const result = document.createElement("span");
        result.className = "score-value";
        result.textContent = `${entry.score} wins`;

        row.append(rank, name, result);

        leaderboardList.appendChild(row);
    });
}

function recordPlayerWin(finalScore) {

    const entries = loadLeaderboard();

    entries.push({
        name: "Player",
        score: finalScore,
        date: new Date().toISOString()
    });

    // Sort highest scores first
    entries.sort((a, b) => b.score - a.score);

    // Keep only the top 5
    saveLeaderboard(entries.slice(0, 5));

    renderLeaderboard();
}

function clearLeaderboard() {

    const confirmed = confirm(
        "Are you sure you want to clear the leaderboard?"
    );

    if (!confirmed) return;

    localStorage.removeItem(HIGH_SCORE_KEY);

    renderLeaderboard();
}


// =================================
// 6. SOUND EFFECTS
// =================================

function playSound(type) {

    try {

        const AudioAPI =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioAPI) return;

        if (!audioContext) {
            audioContext = new AudioAPI();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        let frequency = 350;
        let duration = 0.22;

        if (type === "win") {
            frequency = 660;
            duration = 0.3;
        }

        else if (type === "lose") {
            frequency = 180;
            duration = 0.35;
        }

        else if (type === "draw") {
            frequency = 350;
            duration = 0.22;
        }

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(
            frequency,
            audioContext.currentTime
        );

        if (type === "win") {
            oscillator.frequency.linearRampToValueAtTime(
                880,
                audioContext.currentTime + duration
            );
        }

        if (type === "lose") {
            oscillator.frequency.linearRampToValueAtTime(
                100,
                audioContext.currentTime + duration
            );
        }

        gain.gain.setValueAtTime(
            0.15,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + duration
        );

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + duration
        );

    } catch (error) {

        console.info(
            "Audio unavailable. Game still works.",
            error
        );
    }
}


// =================================
// 7. COMPUTER CHOICE
// =================================

function getComputerChoice() {

    const randomIndex = Math.floor(
        Math.random() * choices.length
    );

    return choices[randomIndex];
}


// =================================
// 8. CHECK WINNER
// =================================

function checkWinner(player, computer) {

    if (player === computer) {
        return "draw";
    }

    else if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "player";
    }

    else {
        return "computer";
    }
}


// =================================
// 9. UPDATE SCOREBOARD
// =================================

function updateScoreboard() {

    playerScoreElement.textContent = score.player;
    computerScoreElement.textContent = score.computer;

    const roundsPlayed = score.player + score.computer;

    if (!gameStarted && !gameOver) {
        roundNumber.textContent = "READY";
    } else {
        roundNumber.textContent =
            `ROUND ${Math.min(roundsPlayed + 1, 5)} / 5`;
    }
}


// =================================
// 10. SHOW RESULT
// =================================

function showResult(title, message, resultClass = "") {

    resultTitle.textContent = title;
    resultMessage.textContent = message;

    resultSection.className = "result-section";

    if (resultClass) {
        resultSection.classList.add(resultClass);
    }
}


// =================================
// 11. ANIMATIONS
// =================================

function animateChoice(element) {

    element.classList.remove("animate-choice");

    // Restart animation
    void element.offsetWidth;

    element.classList.add("animate-choice");
}

function animateScore(element) {

    const card = element.closest(".score-card");

    card.classList.remove("score-pop");

    void card.offsetWidth;

    card.classList.add("score-pop");
}


// =================================
// 12. ENABLE / DISABLE BUTTONS
// =================================

function setChoiceButtons(enabled) {

    choiceButtons.forEach(button => {
        button.disabled = !enabled;
    });
}


// =================================
// 13. START GAME
// =================================

function startGame() {

    if (gameStarted) return;

    if (gameOver) {
        restartGame();
    }

    gameStarted = true;

    setChoiceButtons(true);

    startButton.disabled = true;
    startButton.textContent = "Game In Progress";

    turnMessage.textContent =
        "Your turn! Make your choice.";

    showResult(
        "GAME ON!",
        "Choose Rock, Paper or Scissors to play your round."
    );
}


// =================================
// 14. PLAY GAME
// =================================

function playGame(playerChoice) {

    // Don't play if game hasn't started or has ended
    if (!gameStarted || gameOver) {
        return;
    }

    // Get computer choice
    const computerChoice = getComputerChoice();

    // Show choices
    playerChoiceElement.textContent =
        emojiByChoice[playerChoice];

    computerChoiceElement.textContent =
        emojiByChoice[computerChoice];

    playerChoiceName.textContent = playerChoice;
    computerChoiceName.textContent = computerChoice;

    // Animate choices
    animateChoice(playerChoiceElement);
    animateChoice(computerChoiceElement);

    // Decide winner
    const winner = checkWinner(
        playerChoice,
        computerChoice
    );

    // Player wins
    if (winner === "player") {

        score.player++;

        showResult(
            "🎉 YOU WIN THIS ROUND!",
            `${playerChoice} beats ${computerChoice}. Great move!`,
            "win"
        );

        playSound("win");
        animateScore(playerScoreElement);
    }

    // Computer wins
    else if (winner === "computer") {

        score.computer++;

        showResult(
            "😢 COMPUTER WINS!",
            `${computerChoice} beats ${playerChoice}. Try again!`,
            "lose"
        );

        playSound("lose");
        animateScore(computerScoreElement);
    }

    // Draw
    else {

        showResult(
            "🤝 IT'S A DRAW!",
            "Both players chose the same thing. No points this round!",
            "draw"
        );

        playSound("draw");
    }

    // Update scores
    updateScoreboard();

    // Update turn message
    turnMessage.textContent =
        "Round completed! Make your next move.";

    // Check match winner
    if (
        score.player === winningScore ||
        score.computer === winningScore
    ) {
        finishMatch();
    }
}


// =================================
// 15. FINISH MATCH
// =================================

function finishMatch() {

    gameOver = true;
    gameStarted = false;

    setChoiceButtons(false);

    startButton.disabled = false;
    startButton.textContent = "▶ Start New Match";

    turnMessage.textContent = "Match finished!";

    // Final scores
    finalPlayerScore.textContent = score.player;
    finalComputerScore.textContent = score.computer;

    // Player wins
    if (score.player > score.computer) {

        winnerTitle.textContent =
            "YOU ARE THE CHAMPION!";

        winnerDescription.textContent =
            "Amazing! You defeated the computer. Congratulations!";

        winnerIcon.textContent = "🏆";

        recordPlayerWin(score.player);
    }

    // Computer wins
    else {

        winnerTitle.textContent = "COMPUTER WINS!";

        winnerDescription.textContent =
            "Good game! The computer won this match. Try again!";

        winnerIcon.textContent = "🤖";
    }

    winnerModal.classList.remove("hidden");
}


// =================================
// 16. RESTART GAME
// =================================

function restartGame() {

    // Reset scores
    score.player = 0;
    score.computer = 0;

    gameStarted = false;
    gameOver = false;

    // Disable choices until the game starts
    setChoiceButtons(false);

    // Reset choices
    playerChoiceElement.textContent = "❔";
    computerChoiceElement.textContent = "❔";

    playerChoiceName.textContent = "Waiting...";
    computerChoiceName.textContent = "Waiting...";

    // Update scoreboard
    updateScoreboard();

    // Reset messages
    turnMessage.textContent =
        "Press Start Game to begin.";

    showResult(
        "READY TO PLAY?",
        "Press Start Game, then select Rock, Paper or Scissors."
    );

    // Reset Start button
    startButton.disabled = false;
    startButton.textContent = "▶ Start Game";

    // Close winner modal
    winnerModal.classList.add("hidden");
}


// =================================
// 17. EVENT LISTENERS
// =================================

// Player choices
choiceButtons.forEach(button => {

    button.addEventListener("click", function() {

        const playerChoice = button.dataset.choice;

        playGame(playerChoice);
    });

});

// Start button
startButton.addEventListener("click", startGame);

// Restart button
restartButton.addEventListener("click", restartGame);

// Play again button
playAgainButton.addEventListener("click", restartGame);

// Clear leaderboard
clearLeaderboardButton.addEventListener(
    "click",
    clearLeaderboard
);


// =================================
// 18. INITIALIZE
// =================================

renderLeaderboard();
updateScoreboard();
setChoiceButtons(false);

console.log("Rock Paper Scissors Game is ready!");