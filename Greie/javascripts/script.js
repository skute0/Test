const buttons = document.querySelectorAll(".choice");
const resultText = document.querySelector(".result");
const scoreText = document.querySelector(".score");

import { gameLogic } from "./functionsLibrary";

let games = 0
let wins = 0
let losses = 0
let draws = 0

const choices = [
    {"type": "rock",     "win": "scissors", "lose": "paper"},
    {"type": "paper",    "win": "rock",     "lose": "scissors"},
    {"type": "scissors", "win": "paper",    "lose": "rock"}
]

buttons.forEach(button => {
    button.addEventListener("click", () => {
        console.log("Test")
        console.log(button.value)
        gameLogic(button.value)
    })
});