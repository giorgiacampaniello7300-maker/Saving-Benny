"use strict";

const collectLeash = document.querySelector("#collect-leash");
const leash = document.querySelector("#leash");

collectLeash.addEventListener("click", function() {
    leash.innerText = "Leash: collected";
    collectLeash.style.display = "none";
})