const bubbleWrap = document.querySelector("#bubble-wrap");
const bubbleCounter = document.querySelector("#bubble-counter");
const resetButton = document.querySelector("#reset-button");

const totalBubbles = 100;
const popSound = new Audio("bubble/bubble-pop.wav");

let poppedCount = 0;

function updateCounter() {
    bubbleCounter.textContent = `${poppedCount} / ${totalBubbles} bubbles popped`;
}

function createBubbles() {
    for (let i = 0; i < totalBubbles; i++) {
        const bubble = document.createElement("button");
        bubble.classList.add("bubble");
        bubble.type = "button";
        bubble.setAttribute("aria-label", `Pop bubble ${i + 1}`);

        const shine = document.createElement("span");
        shine.classList.add("bubble-shine");

        const burstMark = document.createElement("span");
        burstMark.classList.add("bubble-burst");
        burstMark.textContent = "×";

        bubble.appendChild(shine);
        bubble.appendChild(burstMark);
        bubbleWrap.appendChild(bubble);
    }
}

bubbleWrap.addEventListener("click", (event) => {
    const clickedBubble = event.target.closest(".bubble");

    if (!clickedBubble || clickedBubble.classList.contains("popped")) {
        return;
    }

    clickedBubble.classList.add("popped");
    poppedCount++;
    updateCounter();

    popSound.currentTime = 0;
    popSound.play();
});

resetButton.addEventListener("click", () => {
    const bubbles = bubbleWrap.querySelectorAll(".bubble");

    bubbles.forEach((bubble) => {
        bubble.classList.remove("popped");
    });

    poppedCount = 0;
    updateCounter();

    popSound.pause();
    popSound.currentTime = 0;
});

createBubbles();
updateCounter();
