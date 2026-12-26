const bubbleWrap = document.querySelector("#bubble-wrap");
const bubbleCounter = document.querySelector("#bubble-counter");
const resetButton = document.querySelector("#reset-button");

const totalBubbles = 100;
const popSound = new Audio("./bubble-pop.wav");

const balloonPopSound = new Audio("./balloon-pop.wav");

// Generate four unique random balloon positions, avoiding previous positions
function generateBalloonIndexes(previousBalloonIndexes = new Set()) {
    const indexes = new Set();

    while (indexes.size < 4) {
        const randomIndex = Math.floor(Math.random() * totalBubbles);

        if (!previousBalloonIndexes.has(randomIndex)) {
            indexes.add(randomIndex);
        }
    }

    return indexes;
}

// Store the randomly selected balloon positions
let balloonIndexes = generateBalloonIndexes();

let poppedCount = 0;
let activePointerId = null;

function updateCounter() {
    bubbleCounter.textContent = `${poppedCount} / ${totalBubbles} bubbles popped`;
}

// Handles the actual popping of an individual bubble
function popBubble(bubble) {
    if (
        !bubble ||
        !bubbleWrap.contains(bubble) ||
        bubble.classList.contains("popped")
    ) {
        return;
    }

    bubble.classList.add("popped");

    poppedCount++;
    updateCounter();

    if (bubble.classList.contains("balloon")) {
    balloonPopSound.currentTime = 0;
    balloonPopSound.play();

    } else {
    popSound.currentTime = 0;
    popSound.play();
    }

}

// Finds the bubble currently underneath the pointer
function popBubbleAtPoint(event) {
    const elementUnderPointer = document.elementFromPoint(
        event.clientX,
        event.clientY
    );

    if (!elementUnderPointer) {
        return;
    }

    const bubble = elementUnderPointer.closest(".bubble");

    popBubble(bubble);
}

function createBubbles() {
    for (let i = 0; i < totalBubbles; i++) {
        const bubble = document.createElement("button");

        bubble.classList.add("bubble");
        bubble.type = "button";

        if (balloonIndexes.has(i)) {
        bubble.classList.add("balloon");
        }

        bubble.setAttribute("aria-label", `Pop bubble ${i + 1}`);

        const shine = document.createElement("span");
        shine.classList.add("bubble-shine");

        const burstMark = document.createElement("span");
        burstMark.classList.add("bubble-burst");
        burstMark.textContent = "x";

        bubble.appendChild(shine);
        bubble.appendChild(burstMark);

        bubbleWrap.appendChild(bubble);
    }
}

// Keep ordinary clicks and keyboard activation working
bubbleWrap.addEventListener("click", (event) => {
    const clickedBubble = event.target.closest(".bubble");

    popBubble(clickedBubble);
});

// Start a drag interaction
bubbleWrap.addEventListener("pointerdown", (event) => {
    // Ignore right-click and middle-click
    if (event.pointerType === "mouse" && event.button !== 0) {
        return;
    }

    // Only track one active pointer at a time
    if (activePointerId !== null) {
        return;
    }

    const startingBubble = event.target.closest(".bubble");

    if (!startingBubble || !bubbleWrap.contains(startingBubble)) {
        return;
    }

    activePointerId = event.pointerId;

    // Pop the first bubble immediately
    popBubble(startingBubble);
});

// Pop bubbles while the pointer is being held and moved
document.addEventListener("pointermove", (event) => {
    if (event.pointerId !== activePointerId) {
        return;
    }

    popBubbleAtPoint(event);
});

// Stop the drag interaction
function stopPointer(event) {
    if (event.pointerId !== activePointerId) {
        return;
    }

    activePointerId = null;
}

document.addEventListener("pointerup", stopPointer);
document.addEventListener("pointercancel", stopPointer);

// refill the bubbles.
resetButton.addEventListener("click", () => {
    activePointerId = null;

   // Generate four new balloon positions
balloonIndexes = generateBalloonIndexes(balloonIndexes);

const bubbles = bubbleWrap.querySelectorAll(".bubble");

bubbles.forEach((bubble, index) => {
    bubble.classList.remove("popped", "balloon");

    if (balloonIndexes.has(index)) {
        bubble.classList.add("balloon");
    }
});

    poppedCount = 0;
    updateCounter();

    popSound.pause();
    popSound.currentTime = 0;

    balloonPopSound.pause();
    balloonPopSound.currentTime = 0;
});

createBubbles();
updateCounter();