"use strict";

let currentScene = 1;
const caveDark = document.querySelector("#cave-dark");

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

    riverTimeout = setTimeout(function() {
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

    if (hasFlashlight === false) {
        caveDark.style.opacity = "1";
    } else {
        caveDark.style.opacity = "0";
}

    ownerPosition = 10;
    ownerBottom = 19;
    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";
    collectFlashlight.style.display = "block";
    storyMessage.innerText = "It's dark in here. Find a flashlight before continuing.";
}

function showCavemen() {
    currentScene = 6;
    game.style.backgroundImage = "url('/static/images/cave.png')";
    caveDark.style.opacity = "0";
    ownerPosition = 10;
    ownerBottom = 19; 
    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";
    storyMessage.innerText = "Oh no! There are cavemen inside the cave!";
    cavemenPosition = -30;
    cavemenFrame = 0;
    cavemen.style.left = cavemenPosition + "%";
    cavemen.style.display = "block";
    cavemenInterval = setInterval(moveCavemen, 150);
}

function showCaveShortcut() {
    currentScene = 7;
    game.style.backgroundImage = "url('/static/images/cave-shortcut.png')";
    ownerPosition = 10;
    ownerBottom = 40;
    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";
    storyMessage.innerText = "Follow the cavemen or take the shortcut to find Benny.";
}

function chooseCavemen() {
    loseLife();

    if(lives > 0) {
        showCaveShortcut();
        storyMessage.innerText = "The cavemen cought you! You lost a life. Try another path.";
    }
}

function showShortcut() {
    currentScene = 8;
    game.style.backgroundImage = "url('/static/images/shortcut.png')";
    ownerPosition = 10;
    ownerBottom = 19;
    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";
    bennyPosition = 75;
    bennyBottom = 40;
    benny.style.left = bennyPosition + "%";
    benny.style.bottom = bennyBottom + "%";
    benny.src = "/static/images/benny-stand.png";
    benny.style.display = "block";
    storyMessage.innerText = "You found a shortcut, Benny must be nearby!";

    shortcutTimeout = setTimeout(function() {
        if(currentScene === 8) {
            storyMessage.innerText = "There's Benny! Move closer and click on him so he can follow you home.";
        }
    }, 3000)
}

function showForestHole() {
    currentScene = 9;
    game.style.backgroundImage = "url('/static/images/forest-hole.png')";
    ownerPosition = 15;
    ownerBottom = 30;
    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";

    bennyPosition = ownerPosition - 8;
    bennyBottom = ownerBottom;
    benny.style.left = bennyPosition + "%";
    benny.style.bottom = bennyBottom + "%";

    storyMessage.innerText = "You made it out of the cave! Which path will lead you home?";
}

function chooseHole() {
    currentScene = 10;
    game.style.backgroundImage = "url('/static/images/hole.png')";
    owner.style.display = "none";
    benny.style.display = "none";

    storyMessage.innerText = "Oh no! You fell into a hole! Unfortunately, you lost all your remaining lives. GAME OVER.";

    holeTimeout = setTimeout(function() {
        while(lives > 0) {
            loseLife();
        }
    }, 7000);
}

function showForest() {
    currentScene = 11;
    game.style.backgroundImage = "url('/static/images/forest.png')",
    ownerPosition = 15;
    ownerBottom = 23;
    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";

    bennyPosition = ownerPosition - 8;
    bennyBottom = ownerBottom;
    benny.style.left = bennyPosition + "%";
    benny.style.bottom = bennyBottom + "%";

    collectBottle.style.display = "block";
    collectCan.style.display = "block";

    storyMessage.innerText = "Almost home! Let's pick up the litter before leaving the forest!";
}
