"use strict";

const owner = document.querySelector("#owner");
const benny = document.querySelector("#benny");
const squirrel = document.querySelector("#squirrel");
const storyMessage = document.querySelector("#story-message");
const cavemen = document.querySelector("#cavemen");

let squirrelPosition = 50;
let squirrelBottom = 10;
let squirrelFrame = 0;
let squirrelInterval;
let bennyPosition = 30;
let bennyBottom = 10; 
let bennyFrame = 0;
let bennyInterval;
let ownerPosition = 10;
let ownerBottom = 10;
let ownerFrame = 0;
let ownerInterval;
let ownerDirection = "right";
let riverInterval;
let cavemenPosition = -30;
let cavemenFrame = 0;
let cavemenInterval;
let chaseTimeout;
let riverTimeout;
let shortcutTimeout;
let holeTimeout;


function moveSquirrel () {
    squirrelPosition = squirrelPosition + 1;
    squirrel.style.left = squirrelPosition + "%";

    squirrelBottom = squirrelBottom + 0.15;
    squirrel.style.bottom = squirrelBottom + "%";

    squirrelFrame = squirrelFrame + 1;
    
    if (squirrelFrame === 4) {
        squirrelFrame = 0;
    }

    squirrel.src = "/static/images/squirrel-run-" + squirrelFrame + ".png";

    if (squirrelPosition >= 100) {
        clearInterval(squirrelInterval);
        squirrel.style.display = "none";
    }
}

function moveBenny () {
    bennyPosition = bennyPosition + 1.2;
    benny.style.left = bennyPosition + "%";

    bennyBottom = bennyBottom + 0.15;
    benny.style.bottom = bennyBottom + "%";

    bennyFrame = bennyFrame + 1; 

    if (bennyFrame ===4) {
        bennyFrame = 0; 
    }

    benny.src = "/static/images/benny-run-" + bennyFrame + ".png";

    if (bennyPosition >= 100) {
        clearInterval(bennyInterval);
        benny.style.display = "none";
        storyMessage.innerText = "Benny is out of sight. You need to find him!";

    }
}

function startChase() {
    storyMessage.innerText = "Oh no! Benny is chasing a squirrel!";
    storyMessage.style.display = "block";
    squirrel.src = "/static/images/squirrel-run-0.png";
    squirrelInterval = setInterval(moveSquirrel, 130);

    chaseTimeout = setTimeout(function() {
        benny.src = "/static/images/benny-run-0.png";
        bennyInterval = setInterval(moveBenny, 130);
    }, 800);
};

function moveCavemen() {
    cavemenPosition = cavemenPosition + 1.5;
    cavemen.style.left = cavemenPosition + "%";

    cavemenFrame = cavemenFrame + 1;
    
    if(cavemenFrame === 4) {
        cavemenFrame = 0;
    }

    cavemen.src = "/static/images/cavemen-run-" + cavemenFrame + ".png";

    if(cavemenPosition >= 100) {
        clearInterval(cavemenInterval);
        cavemen.style.display = "none";
    }
}

function sweepOwner () {
    if (ownerBottom < 45) {
        ownerBottom = ownerBottom + 5;
    } else {
        owner.src = "/static/images/owner-swept.png";
        owner.style.width = "350px";
        owner.style.transform = "scaleX(1)";
        ownerPosition = ownerPosition + 3;
    }

    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";

    if(ownerPosition >= 100) {
        clearInterval(riverInterval);
        owner.style.display = "none";
    }
}

function animateOwner () {
    if (ownerDirection === "right" && ownerPosition < 85) {
        ownerPosition = ownerPosition + 1.5;
    }
    if (ownerDirection === "left" && ownerPosition > 0) {
        ownerPosition = ownerPosition - 1.5;
    }

    if (ownerDirection === "up" && ownerBottom < 65) {
        ownerBottom = ownerBottom + 1.5;
    }
    if (ownerDirection === "down" && ownerBottom > 5) {
        ownerBottom = ownerBottom - 1.5;
    }
    owner.style.left = ownerPosition + "%";
    owner.style.bottom = ownerBottom + "%";

     if(hasBenny === true) {
        if(ownerDirection === "right") {
            bennyPosition = ownerPosition - 8;
            benny.style.transform = "scaleX(1)";
        }
        
        if(ownerDirection === "left") {
            bennyPosition = ownerPosition + 8;
            benny.style.transform = "scaleX(-1)";
        }
        
        bennyBottom = ownerBottom;
        benny.style.left = bennyPosition + "%";
        benny.style.bottom = bennyBottom + "%";
     }

    ownerFrame = ownerFrame + 1;
    if(ownerFrame === 4) {
        ownerFrame = 0;
    }
    owner.src = "/static/images/owner-run-" + ownerFrame + ".png";

    if(hasBenny === true) {
        benny.src = "/static/images/benny-run-" + ownerFrame + ".png";
    }
    if(ownerPosition >= 85 && currentScene === 1 && bennyPosition >= 100 && squirrelPosition >= 100) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        showSecondPark();

        } 

    if(ownerPosition >= 85 && currentScene === 2 && hasLeash === false) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        storyMessage.innerText = "You need to collect Benny's leash before continuing."
    }

    if (ownerPosition >= 85 && currentScene === 2 && hasLeash === true) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        showRiverCave();
    }

    if (ownerPosition >= 85 && currentScene === 3 && ownerBottom >= 45) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        chooseRiver();
    }
    if (ownerPosition >= 85 && currentScene === 3 && ownerBottom < 45) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        showCave();
    }
    if(ownerPosition >= 85 && currentScene === 5 && hasFlashlight === false)  {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        storyMessage.innerText = "It's too dark to continue. You need a flashlight!";
    }
    if (ownerPosition >= 85 && currentScene === 5 && hasFlashlight === true) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        showCavemen();
    }
    if(ownerPosition >= 85 && currentScene === 6 && cavemenPosition >= 100) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        showCaveShortcut();
    }
    if(ownerPosition >= 85 && currentScene === 7 && ownerBottom >= 45) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        chooseCavemen();
    }
    if(ownerPosition >= 85 && currentScene === 7 && ownerBottom < 45) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        showShortcut();
    }
    if(ownerPosition >= 85 && currentScene === 8 && hasBenny === false) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        storyMessage.innerText = "You can't leave without Benny!";
    }
    if(ownerPosition >= 85 && currentScene === 8 && hasBenny === true) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        benny.src = "/static/images/benny-stand.png";
        showForestHole();
    }
    if(ownerPosition >= 85 && currentScene === 9 && ownerBottom >= 45) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        benny.src = "/static/images/benny-stand.png";
        chooseHole();
    }
    if(ownerPosition >= 85 && currentScene === 9 && ownerBottom < 45) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        benny.src = "/static/images/benny-stand.png";
        showForest();
    }
    if(ownerPosition >= 85 && currentScene === 11) {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src =  "/static/images/owner-stand.png";
        benny.src = "/static/images/benny-stand.png";

        if(hasBottle === true && hasCan === true) {
            game.style.display = "none";
            victory.style.display = "block";
        } else {
            storyMessage.innerText = "Remember to collect all the litter before going home!";
        }
    }
}

document.addEventListener("keydown", function(evt) {
    if(game.style.display === "block" && currentScene !== 4 && currentScene !== 10) {
        if(evt.key === "ArrowRight" &&  ownerPosition < 85) {
            ownerDirection = "right";
            owner.style.transform = "scaleX(1)";
            if (!ownerInterval) {
                ownerInterval = setInterval(animateOwner, 150);
            } 
        } 
        if (evt.key === "ArrowLeft" && ownerPosition > 0) {
            ownerDirection  = "left";
            owner.style.transform = "scaleX(-1)";
            if (!ownerInterval) {
                ownerInterval = setInterval(animateOwner, 150);
            }
        }
        if (evt.key === "ArrowUp" && ownerBottom < 65) {
            ownerDirection  = "up";
            if (!ownerInterval) {
                ownerInterval = setInterval(animateOwner, 150);
            }
        }
        if (evt.key === "ArrowDown" && ownerBottom > 5) {
            ownerDirection  = "down";
            if (!ownerInterval) {
                ownerInterval = setInterval(animateOwner, 150);
            }
        }
    }});

document.addEventListener("keyup", function(evt) {
    if(evt.key === "ArrowRight" || evt.key === "ArrowLeft" || evt.key === "ArrowUp" || evt.key === "ArrowDown") {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
        if(hasBenny === true) {
            benny.src = "/static/images/benny-stand.png";
        }
    }

})