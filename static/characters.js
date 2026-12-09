"use strict";

const owner = document.querySelector("#owner");
const benny = document.querySelector("#benny");
const squirrel = document.querySelector("#squirrel");
const storyMessage = document.querySelector("#story-message");

let squirrelPosition = 50;
let squirrelBottom = 10;
let squirrelFrame = 0;
let squirrelInterval;
let bennyPosition = 30;
let bennyBottom = 10; 
let bennyFrame = 0;
let bennyInterval;
let ownerPosition = 10;
let ownerFrame = 0;
let ownerInterval;
let ownerDirection = "right";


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

newGame.addEventListener("click", function() {
    storyMessage.innerText = "Oh no! Benny is chasing a squirrel!";
    storyMessage.style.display = "block";
    squirrel.src = "/static/images/squirrel-run-0.png";
    squirrelInterval = setInterval(moveSquirrel, 130);

    setTimeout(function() {
        benny.src = "/static/images/benny-run-0.png";
        bennyInterval = setInterval(moveBenny, 130);
    }, 800);
});

function animateOwner () {
    if (ownerDirection === "right" && ownerPosition < 85) {
        ownerPosition = ownerPosition + 1.5;
    }
    if (ownerDirection === "left" && ownerPosition > 0) {
        ownerPosition = ownerPosition - 1.5;
    }
    owner.style.left = ownerPosition + "%";

    ownerFrame = ownerFrame + 1;
    if(ownerFrame === 4) {
        ownerFrame = 0;
    }
    owner.src = "/static/images/owner-run-" + ownerFrame + ".png";

}

document.addEventListener("keydown", function(evt) {
    if(game.style.display === "block") {
        if(evt.key === "ArrowRight" &&  ownerPosition < 85) {
            ownerDirection = "right";
            owner.style.transform = "scaleX(1)";
            if (!ownerInterval) {
                ownerInterval = setInterval(animateOwner, 150);
            } 
        } if (evt.key === "ArrowLeft" && ownerPosition > 0) {
            ownerDirection  = "left";
            owner.style.transform = "scaleX(-1)";
            if (!ownerInterval) {
                ownerInterval = setInterval(animateOwner, 150);
            }
        }
    }
});

document.addEventListener("keyup", function(evt) {
    if(evt.key === "ArrowRight" || evt.key === "ArrowLeft") {
        clearInterval(ownerInterval);
        ownerInterval = undefined;
        owner.src = "/static/images/owner-stand.png";
    }

})