// Reaction time game
const pad = document.querySelector("#reaction-pad");
const bestScore = document.querySelector("#best-score");

let timer;
let startTime;
let best = null;

// Changes what the panel looks like and what it says
function setPad(state, text) {
  pad.dataset.state = state;
  pad.textContent = text;
}

// Turns the panel gold after a random wait of 1.5 to 4 seconds
function startRound() {
  setPad("waiting", "Wait for gold...");
  const delay = 1500 + Math.random() * 2500;

  timer = setTimeout(function () {
    startTime = Date.now();
    setPad("ready", "Press now!");
  }, delay);
}

pad.addEventListener("click", function () {
  const state = pad.dataset.state;

  if (state === "idle") {
    startRound();
  } else if (state === "waiting") {
    clearTimeout(timer);
    setPad("idle", "Too early. Press to try again.");
  } else {
    const time = Date.now() - startTime;

    if (best === null || time < best) {
      best = time;
    }

    setPad("idle", time + " ms. Press to play again.");
    bestScore.textContent = "Best so far: " + best + " ms";
  }
});
