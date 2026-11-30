# 🎮 RPS ARENA – Rock Paper Scissors

RPS Arena is an interactive Rock Paper Scissors game built using **HTML, CSS, and JavaScript**. Players compete against the computer in a Best-of-5 match, with the first player to reach 3 points winning the match.

The game features a modern dark-themed interface, real-time score tracking, sound effects, animations, and a leaderboard that saves results using browser local storage.

## ✨ Features

- **Best-of-5 Match:** First player to reach 3 points wins.
- **Player vs Computer:** Play Rock, Paper, or Scissors against the computer.
- **Random Computer Choices:** Computer selections are generated using `Math.random()`.
- **Live Scoreboard:** Displays player and computer scores.
- **Start and Restart:** Start a new match or reset the current game.
- **Winner Announcement:** Displays the final result when a match ends.
- **Leaderboard:** Saves the top 5 winning scores using `localStorage`.
- **Sound Effects:** Different sounds for winning, losing, and drawing.
- **Animations:** Animated choices, score updates, and winner modal.
- **Responsive Design:** Works on desktop and mobile screens.
- **Clear Leaderboard:** Allows players to remove saved leaderboard records.

## 🛠️ Technologies Used

- HTML5 – Game structure.
- CSS3 – Styling, layout, animations, and responsive design.
- JavaScript – Game logic, DOM manipulation, event handling, and local storage.
- Web Audio API – Sound effects.
- Google Fonts (Inter) – Typography.

## 📂 Project Structure

```text
RPS-Arena/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🎯 How to Play

1. Open the game in your browser.
2. Click **Start Game** to begin.
3. Choose Rock, Paper, or Scissors.
4. The computer randomly selects its choice.
5. The winner of each round receives one point.
6. The first player to reach 3 points wins the match.
7. Click **Play Again** to start another match.

## 📋 Game Rules

- Rock beats Scissors.
- Scissors beats Paper.
- Paper beats Rock.
- If both players choose the same option, the round is a draw and no points are awarded.

## 💾 Leaderboard

The game uses browser `localStorage` to save completed player victories.

- Displays the top 5 winning scores.
- Automatically sorts scores from highest to lowest.
- Keeps leaderboard records after refreshing the page.
- Includes an option to clear saved records.

**Note:** Leaderboard data is stored locally in the browser and is not shared between different devices or browsers.

## 🚀 How to Run the Project

1. Download or clone this repository.
2. Open the project folder.
3. Make sure `index.html`, `style.css`, and `script.js` are in the same folder.
4. Open `index.html` in your web browser.
5. Start playing!

## 📱 Responsive Design

RPS Arena uses CSS media queries to adjust its layout for smaller screens, making the game playable on both desktop and mobile devices.

## 👨‍💻 Author

**Mohamed Ismail Barre**

## 📄 License

This project was created as a learning assignment. You are welcome to explore and use it for educational purposes.
