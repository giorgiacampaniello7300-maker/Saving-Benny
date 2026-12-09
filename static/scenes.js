"use strict";

let currentScene = 1;

function showSecondPark() {
    currentScene = 2;
    game.style.backgroundImage = "url('/static/images/park-2.png')";
    ownerPosition = 10;
    owner.style.left = ownerPosition + "%";
    ownerBottom = 19;
    owner.style.bottom = ownerBottom + "%";
    collectLeash.style.display = "block";
    storyMessage.innerText = "That's Benny's leash! Move closer and click on it to collect it!";
}

function showRiverCave() {
    currentScene = 3;
    game.style.backgroundImage = "url('/static/images/river-cave.png')";
    ownerPosition = 10;
    owner.style.left = ownerPosition + "%";
    ownerBottom = 45;
    owner.style.bottom = ownerBottom + "%";
    storyMessage.innerText = "The trail splits into two paths. Which way did Benny go?";
}

function showRiver() {
    currentScene = 4;
    game.style.backgroundImage = "url('/static/images/river.png')";
    ownerPosition = 10;
    owner.style.left = ownerPosition + "%";
    ownerBottom = 19; 
    owner.style.bottom = ownerBottom + "%";
    storyMessage.innerText = "Oh no! The current is too strong. This is the wrong path!";

}

function chooseRiver() {
    showRiver();
    riverInterval = setInterval(sweepOwner, 130);

    setTimeout(function() {
        clearInterval(riverInterval);
        owner.style.display = "block";
        owner.src = "/static/images/owner-stand.png";
        owner.style.width = "";
        loseLife();

        if (lives > 0) {
            showSecondPark();
            collectLeash.style.display = "none";
            storyMessage.innerText = "You lost a life! Follow the trail and try another path."
        }
    }, 6000)
};

function showCave() {
    currentScene = 5;
    game.style.backgroundImage = "url('/static/images/cave.png')";
    ownerPosition = 10;
    ownerBottom = 19;
    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";
    collectFlashlight.style.display = "block";
    storyMessage.innerText = "It's dark in here. Find a flashlight before continuing.";
}

function showCavemen() {
    currentScene = 6;
    ownerPosition = 10;
    ownerBottom = 19; 
    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";
    storyMessage.innerText = "Oh no! There are cavemen inside the cave!";
}