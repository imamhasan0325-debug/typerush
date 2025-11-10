const quotes = [
  "Fast typing comes from patience, not pressure. Breathe deeply, focus on the screen, and let your fingers flow naturally as you chase higher words-per-minute scores.",
  "Fast typing comes from patience, not pressure. Breathe deeply, focus on the screen, and let your fingers flow naturally as you chase higher words-per-minute scores.",
  "A fast typist doesn’t just type quickly — they think ahead. Anticipate the next word, keep your posture straight, and maintain steady rhythm throughout your session.",
  "Accuracy matters more than speed. Make sure every word is correct before chasing high scores. Consistency will naturally build speed over time."
];

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const timeEl = document.getElementById("time");
const speedEl = document.getElementById("speed");
const accuracyEl = document.getElementById("accuracy");
const startBtn = document.getElementById("start-btn");

let time = 30;
let timer;
let isRunning = false;
let currentQuote = "";
let startTime;

function startTest() {
  if (isRunning) return;

  isRunning = true;
  inputEl.disabled = false;
  inputEl.value = "";
  inputEl.focus();

  currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.textContent = currentQuote;

  time = 30;
  timeEl.textContent = time;
  speedEl.textContent = 0;
  accuracyEl.textContent = 0;

  startTime = new Date();

  timer = setInterval(updateTime, 1000);
}

function updateTime() {
  time--;
  timeEl.textContent = time;

  if (time === 0) {
    endTest();
  }
}

function endTest() {
  clearInterval(timer);
  isRunning = false;
  inputEl.disabled = true;

  const typedText = inputEl.value.trim();
  const wordsTyped = typedText.split(/\s+/).length;
  const timeTaken = (30 - time) / 60; // minutess
  const wpm = Math.round(wordsTyped / timeTaken);

  const correctWords = typedText.split(" ").filter((word, i) => word === currentQuote.split(" ")[i]).length;
  const accuracy = Math.round((correctWords / currentQuote.split(" ").length) * 100);

  speedEl.textContent = isNaN(wpm) ? 0 : wpm;
  accuracyEl.textContent = isNaN(accuracy) ? 0 : accuracy;
  quoteEl.textContent = "Test Completed! 🎉";
}

startBtn.addEventListener("click", startTest);
