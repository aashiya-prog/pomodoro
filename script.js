let time = 25 * 60;
let timer;
let running = false;

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  document.getElementById("timer").innerText =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function startTimer() {
  if (running) return;

  let input = document.getElementById("minutesInput").value;
  if (!running) time = input * 60;

  running = true;

  timer = setInterval(() => {
    if (time > 0) {
      time--;
      updateDisplay();
    } else {
      clearInterval(timer);
      alert("Time's up!");
      running = false;
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  running = false;
}

function resetTimer() {
  clearInterval(timer);
  let input = document.getElementById("minutesInput").value;
  time = input * 60;
  running = false;
  updateDisplay();
}

updateDisplay();