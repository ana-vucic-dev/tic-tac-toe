# <img src="assets/favicon/favicon.svg" alt="Tic-Tac-Toe icon" width="20" height="20"> Tic-Tac-Toe

A responsive, keyboard-first, accessible **Tic-Tac-Toe game built with vanilla JavaScript**, featuring a modular architecture and persistent state management.

It includes two game modes with a computer opponent, including a Minimax-based AI with controlled randomness for engaging gameplay.

![Tic-Tac-Toe main board](assets/demo/board.png)

<div align="center">

![JavaScript](https://img.shields.io/badge/javascript-yellow?style=for-the-badge) ![HTML](https://img.shields.io/badge/html-orange?style=for-the-badge) ![CSS3](https://img.shields.io/badge/css-rebeccapurple?style=for-the-badge) ![GitHub License](https://img.shields.io/github/license/ana-vucic-dev/tic-tac-toe?style=for-the-badge)

</div>

## ⫶☰ Table of Contents

- [Demo](#-demo)
- [Technical Highlights](#technical-highlights)
- [Features](#-features)
- [Running Locally](#-running-locally)
- [Project Structure](#-project-structure)
- [Project Status](#-project-status)

## 📷 Demo

[![GitHub Pages](https://img.shields.io/badge/live%20demo-online?style=for-the-badge&logo=github%20pages&logoSize=auto&labelColor=gray)](https://ana-vucic-dev.github.io/tic-tac-toe/)

### 🤖 Player vs. Computer (AI Mode)

![Tic-Tac-Toe AI gameplay demo](assets/demo/ai-demo.gif)

<details>
  <summary><strong>More screenshots</strong></summary>

<br>

<em>Additional UI and accessibility features</em>

### Game Mode Selection Dialog

![Game mode modal](assets/demo/mode-modal.png)

### Keyboard Navigation & Win Highlight

![Keyboard navigation](assets/demo/keyboard.png)

### Mobile View

<img src="assets/demo/mobile.png" alt="Tic-Tac-Toe mobile view" height="400">

</details>

<a id="technical-highlights"></a>

## 🛠️ Technical Highlights

- Modular ES6 architecture with decoupled game logic and UI rendering

- Dedicated controller layer for game flow orchestration

- Centralized state management with module-scoped state (no global variables)

- Minimax AI with injected randomness for human-like play

- Persistent game state using `localStorage` (rounds, scores, mode, current progress)

- Fully keyboard-accessible UI with focus management

## ✨ Features

### 🎮 Gameplay

- Two game modes:
  - **Casual mode** with random computer moves

  - **AI mode** with a Minimax-based opponent

- Turn and round tracking with status updates

- Session-based scoreboard for wins and draws

- Win highlights and winning score tracking

- _Restart_ and _Next Round_ controls

### ✅ Game State Validation

- Prevents moves on occupied cells

- Disables input during AI turns and after the game ends

### ⌨ Accessibility & UX

- Keyboard-first interface with logical focus order

- Optional arrow-key navigation for the game board

- Focus-trapped slide-in navigation menu

- Accessible game mode selection `<dialog>`

- ARIA live regions for status announcements

### 📱 Responsive Design

- Fully responsive layout for mobile and desktop

- Touch-friendly controls with keyboard parity

## 🚀 Running Locally

1. Clone the repository:

```bash
git clone https://github.com/ana-vucic-dev/tic-tac-toe.git
```

2. Open `index.html` in your browser (no build step required).

## 📂 Project Structure

High-level overview of the project organization, grouped by responsibility:

```text
/
├── index.html
├── styles.css
├── src/
│   ├── main.js                 # App bootstrap
│   ├── state.js                # Centralized game state
│   ├── ai.js                   # AI strategies (random + Minimax)
│   ├── game-logic.js           # Game rules and win detection
│   ├── game-controller.js      # Game flow orchestration
│   └── ui/
│   │   ├── game-mode-modal.js  # Game mode dialog logic
│   │   ├── game-ui.js          # UI rendering and updates
│   │   ├── navbar.js           # Slide-in navigation menu
│   │   ├── trap-focus.js       # Focus trapping for the navbar
│   │   └── navigation.js       # Arrow-key board navigation
├── assets/
│   ├── demo/
│   └── favicon/
├── .gitignore
├── README.md
└── LICENSE
```

## 🔒 Project Status

This project is **feature-complete** and maintained as a portfolio piece. Bug reports are welcome, but no new features are currently planned.

## ⭐ Like This Project?

**Give it a ⭐ if you found it interesting!**

Thanks for checking it out! 😊
