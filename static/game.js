"use strict";

const collectLeash = document.querySelector("#collect-leash");
const leash = document.querySelector("#leash");
let hasLeash = false;
const collectFlashlight = document.querySelector("#collect-flashlight");
const flashlight = document.querySelector("#flashlight");
let hasFlashlight = false;
let hasBenny = false;
const collectBottle = document.querySelector("#collect-bottle");
const collectCan = document.querySelector("#collect-can");
let hasBottle = false;
let hasCan = false;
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

benny.addEventListener("click", function() {
    if(currentScene === 8) {
        if(ownerPosition >= 65 && ownerPosition <= 80 && hasLeash === true) {
            hasBenny = true;
            storyMessage.innerText =  "You found Benny and attached his leash! Time to go home.";
        } else {
            storyMessage.innerText = "Move closer to Benny.";
        }
    }
});

collectBottle.addEventListener("click", function() {
    if(ownerPosition >= 25 && ownerPosition <= 45) {
        hasBottle = true;
        collectBottle.style.display = "none";
        storyMessage.innerText = "You collected a plastic bottle.";
    } else {
        storyMessage.innerText = "Move closer to collect the bottle.";
    }
});

collectCan.addEventListener("click", function() {
    if(ownerPosition >= 55 && ownerPosition <= 75) {
        hasCan = true,
        collectCan.style.display = "none";
        storyMessage.innerText = "You collected a can.";
    } else {
        storyMessage.innerText = "Move closer to the can.";
    }
})