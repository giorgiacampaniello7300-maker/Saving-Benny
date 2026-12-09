"use strict";

const collectLeash = document.querySelector("#collect-leash");
const leash = document.querySelector("#leash");
let hasLeash = false;
const collectFlashlight = document.querySelector("#collect-flashlight");
const flashlight = document.querySelector("#flashlight");
let hasFlashlight = false;
let lives = 3;
const LivesDisplay = document.querySelector("#lives");

function loseLife () {
    lives = lives - 1;

    if (lives === 2) {
        LivesDisplay.innerText = "♥ ♥";
    } else if (lives === 1) {
        LivesDisplay.innerText = "♥";
    } else if (lives === 0) {
        LivesDisplay.innerText = "";
        game.style.display = "none";
        gameOver.style.display = "block";
    }
}


collectLeash.addEventListener("click", function() {
    if(ownerPosition >= 50 && ownerPosition <= 70) {
        hasLeash = true,
        leash.innerText = "Leash: collected";
        collectLeash.style.display = "none";
        storyMessage.innerText = "You found Benny's leash. Keep following the trail.";
    } else {
        storyMessage.innerText = "Move closer to collect Benny's leash."
    }
});

collectFlashlight.addEventListener("click", function() {
    if(ownerPosition >= 50 && ownerPosition <= 70) {
        hasFlashlight = true;
        flashlight.innerText = "Flashlight: collected";
        collectFlashlight.style.display = "none",
        storyMessage.innerText = "You found a flashlight! Keep exploring the cave.";
    } else {
        storyMessage.innerText = "Move closer to collect the flashlight.";
    }
});