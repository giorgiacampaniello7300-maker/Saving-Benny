"use strict";

const howToPlay = document.querySelector("#how-to-play");
const start = document.querySelector("#start");
const instructions = document.querySelector("#instructions");
const backButton = document.querySelector("#back-button");
const game = document.querySelector("#game");
const menuHeader = document.querySelector("#menu-header")
const gameOver = document.querySelector("#game-over");
const victory = document.querySelector("#victory");
const newGame = document.querySelector("#new-game");
const continueGame = document.querySelector("#continue-game");
const defeatMenu = document.querySelector("#defeat-menu");
const victoryMenu = document.querySelector("#victory-menu");
const tryAgain = document.querySelector("#try-again");
const playAgain = document.querySelector("#play-again");
const saveExit = document.querySelector("#save-exit");
const ageCheck = document.querySelector("#age-check");
const age = document.querySelector("#age");
const checkAge = document.querySelector("#check-age");
const ageMessage = document.querySelector("#age-message");

start.style.display = "none";
instructions.style.display = "none";
game.style.display = "none";
gameOver.style.display = "none";
victory.style.display = "none";
ageMessage.style.display = "none";

howToPlay.addEventListener("click", function() {
    start.style.display = "none";
    instructions.style.display = "block";
});

backButton.addEventListener("click", function() {
    instructions.style.display = "none";
    start.style.display = "block";
});

newGame.addEventListener("click", async function() {
    start.style.display = "none";
    menuHeader.style.display = "none";
    game.style.display = "block";
    if (await resetGame()) {
        startChase();
    }
});

continueGame.addEventListener("click", async function() {
    if (await restoreGame()) {
        start.style.display = "none";
        menuHeader.style.display = "none";
        game.style.display = "block";
    } else {
        alert ("No saved game available.");
    }
})

defeatMenu.addEventListener("click", function() {
    gameOver.style.display = "none";
    start.style.display = "block";
});

victoryMenu.addEventListener("click", function() {
    victory.style.display = "none";
    start.style.display = "block";
});

tryAgain.addEventListener("click", async function() {
    gameOver.style.display = "none";
    game.style.display = "block";
    if (await resetGame()) {
        startChase();
    }
});


playAgain.addEventListener("click", async function() {
    victory.style.display = "none";
    game.style.display = "block";
    if (await resetGame()) {
        startChase();
    }
});

saveExit.addEventListener("click", async function() {
    stopAnimations();
    if(!await saveGame()) {
        storyMessage.innerText = "Unable to save the game. Please try again.";
        return;
    }
    game.style.display = "none";
    menuHeader.style.display = "block";
    start.style.display = "block";
});

checkAge.addEventListener("click", function() {
    if (Number(age.value) >= 12) {
        ageCheck.style.display = "none";
        start.style.display = "block";
    } else {
        ageMessage.innerText = "You must be at least 12 years old to play.";
        ageMessage.style.display = "block";
    }
});