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

async function getInitialState() {
    try {
        const response = await fetch("/api/start");
        const data = await response.json();
        return data;

    } catch (error) {
        console.log(error.message);
    }
}

async function getSavedState() {
    try {
        const response = await fetch("/api/continue");
        const data = await response.json();
        return data;
    } catch (error) {
        console.log(error.message);
    }
}

async function saveGame() {
    const gameState = {
        currentScene: currentScene,
        lives: lives,
        hasLeash: hasLeash,
        hasFlashlight: hasFlashlight,
        hasBenny: hasBenny,
        hasBottle: hasBottle,
        hasCan: hasCan,
        ownerPosition: ownerPosition,
        ownerBottom: ownerBottom
    };

    try {
        const response = await fetch("/api/save", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(gameState)
        });

        if(response.ok) {
            return true;
        } else {
            return false;
        }

    } catch (error) {
        console.log(error.message);
        return false;
    }
}

function stopAnimations() {
    clearInterval(ownerInterval);
    clearInterval(bennyInterval);
    clearInterval(squirrelInterval);
    clearInterval(cavemenInterval);
    clearInterval(riverInterval);

    ownerInterval = undefined;
    bennyInterval = undefined;
    squirrelInterval = undefined;
    cavemenInterval = undefined;
    riverInterval = undefined;
    
    clearTimeout(chaseTimeout);
    clearTimeout(riverTimeout);
    clearTimeout(shortcutTimeout);
    clearTimeout(holeTimeout);
}

async function resetGame () {
    stopAnimations();

    const data = await getInitialState();

    if (!data) {
        return false;
    }

    lives = data.lives;
    hasLeash = data.hasLeash;
    hasFlashlight = data.hasFlashlight;
    hasBenny = data.hasBenny;
    hasBottle = data.hasBottle;
    hasCan = data.hasCan;

    LivesDisplay.innerText = "♥ ♥ ♥";
    leash.innerText = "Leash: not collected";
    flashlight.innerText = "Flashlight: not collected";

    collectLeash.style.display = "none";
    collectFlashlight.style.display = "none";
    collectBottle.style.display = "none";
    collectCan.style.display = "none";

    currentScene = data.currentScene;

    game.style.backgroundImage = "url('/static/images/park.png')";
    caveDark.style.opacity = "0";

    ownerPosition = 10;
    ownerBottom = 10;
    ownerFrame = 0;
    ownerDirection = "right",

    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";
    owner.style.transform = "scaleX(1)";
    owner.style.width = "";
    owner.style.display = "block";
    owner.src = "/static/images/owner-stand.png";

    bennyPosition = 30;
    bennyBottom = 10;
    bennyFrame = 0;

    benny.style.left = bennyPosition + "%";
    benny.style.bottom = bennyBottom + "%";
    benny.style.transform = "scaleX(1)";
    benny.style.display = "block";
    benny.src = "/static/images/benny-stand.png";

    squirrelPosition = 50;
    squirrelBottom = 10;
    squirrelFrame = 0;

    squirrel.style.left = squirrelPosition + "%";
    squirrel.style.bottom = squirrelBottom + "%";
    squirrel.style.display = "block";
    squirrel.src = "/static/images/squirrel-sit.png";
    
    cavemen.style.display = "none";

    return true;

}

async function restoreGame() {
    const data = await getSavedState();

    if(!data || !data.currentScene) {
        return false;
    }

    stopAnimations();
    caveDark.style.opacity = "0";

    currentScene = data.currentScene;
    lives = data.lives;
    hasLeash = data.hasLeash;
    hasFlashlight = data.hasFlashlight;
    hasBenny = data.hasBenny;
    hasBottle = data.hasBottle;
    hasCan = data.hasCan;

    if(lives === 3) {
        LivesDisplay.innerText = "♥ ♥ ♥";
    } else if(lives === 2) {
        LivesDisplay.innerText = "♥ ♥";
    } else if(lives === 1) {
        LivesDisplay.innerText = "♥";
    }

    if(hasLeash === true) {
        leash.innerText = "Leash: collected";
    } else {
        leash.innerText = "Leash: not collected";
    }
    if(hasFlashlight === true) {
        flashlight.innerText = "Flashlight: collected";
    } else {
        flashlight.innerText = "Flashlight: not collected";
    }

    owner.style.display = "block";
    owner.src = "/static/images/owner-stand.png";
    owner.style.width = "";
    storyMessage.style.display = "block";

    benny.style.display = "none";
    squirrel.style.display = "none";
    cavemen.style.display = "none";

    collectLeash.style.display = "none";
    collectFlashlight.style.display = "none";
    collectBottle.style.display = "none";
    collectCan.style.display = "none";

    if(currentScene === 1) {
        game.style.backgroundImage = "url('/static/images/park.png')";
    } else if (currentScene === 2) {
        showSecondPark();
    } else if (currentScene === 3) {
        showRiverCave();
    } else if (currentScene === 4) {
        chooseRiver();
    } else if (currentScene === 5) {
        showCave();
    } else if (currentScene === 6) {
        showCavemen();
    } else if (currentScene === 7) {
        showCaveShortcut();
    } else if (currentScene === 8) {
        showShortcut();
    } else if (currentScene === 9) {
        showForestHole();
    } else if (currentScene === 10) {
        chooseHole();
    } else if (currentScene === 11) {
        showForest();
    }

    if (currentScene !== 4 && currentScene !== 10) {
        ownerPosition = data.ownerPosition;
        ownerBottom = data.ownerBottom;

        owner.style.left = ownerPosition + "%";
        owner.style.bottom = ownerBottom + "%";
    }

    if (hasLeash === true) {
        collectLeash.style.display = "none";
    }
    if (hasFlashlight === true) {
        collectFlashlight.style.display = "none";
    }
    if (hasBottle === true) {
        collectBottle.style.display = "none";
    }
    if (hasCan === true) {
        collectCan.style.display = "none";
    }

    if (hasBenny === true && currentScene !== 10) {
        bennyPosition = ownerPosition - 8;
        bennyBottom = ownerBottom;

        benny.style.left = bennyPosition + "%";
        benny.style.bottom = bennyBottom + "%";
        benny.src = "/static/images/benny-stand.png";
        benny.style.display = "block";
    }

    if (currentScene === 1) {
        bennyPosition = 30;
        bennyBottom = 10;
        bennyFrame = 0;

        squirrelPosition = 50;
        squirrelBottom = 10;
        squirrelFrame = 0;

        benny.style.left = bennyPosition + "%";
        benny.style.bottom = bennyBottom + "%";

        squirrel.style.left = squirrelPosition + "%";
        squirrel.style.bottom = squirrelBottom + "%";

        benny.style.display = "block";
        squirrel.style.display = "block";

        startChase();
    }
    return true;
}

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
        caveDark.style.opacity = "0";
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
            storyMessage.innerText = "You found Benny! He's ready to follow you home.";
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