// ==========================
// ELEMENTS
// ==========================

const textDisplay = document.querySelector(".text-display");
const typingInput = document.querySelector(".typing-input");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const progressBar = document.querySelector(".progress-bar");
const resetBtn = document.querySelector(".reset-btn");

// ==========================
// SAMPLE TEXTS
// ==========================

const paragraphs = [
  "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet.",
  "Programming is the process of creating a set of instructions that tell a computer how to perform a task.",
  "Web development combines creativity and logic to build interactive and responsive websites.",
  "Success in software development comes from consistent practice and a willingness to learn new concepts.",
  "Typing speed tests are a great way to improve accuracy, focus, and keyboard familiarity."
];

// ==========================
// VARIABLES
// ==========================

let currentText = "";
let timeLeft = 60;
let timer = null;
let started = false;

let correctChars = 0;
let incorrectChars = 0;

// ==========================
// LOAD TEXT
// ==========================

function loadParagraph() {
  currentText =
    paragraphs[Math.floor(Math.random() * paragraphs.length)];

  textDisplay.innerHTML = "";

  currentText.split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    textDisplay.appendChild(span);
  });

  textDisplay.querySelector("span").classList.add("current");
}

loadParagraph();

// ==========================
// START TIMER
// ==========================

function startTimer() {

  timer = setInterval(() => {

    timeLeft--;

    timerEl.textContent = timeLeft;

    const progress =
      ((60 - timeLeft) / 60) * 100;

    progressBar.style.width = progress + "%";

    if (timeLeft <= 0) {
      finishTest();
    }

  }, 1000);
}

// ==========================
// INPUT HANDLER
// ==========================

typingInput.addEventListener("input", () => {

  if (!started) {
    started = true;
    startTimer();
  }

  const chars = textDisplay.querySelectorAll("span");
  const typed = typingInput.value.split("");

  correctChars = 0;
  incorrectChars = 0;

  chars.forEach((charSpan, index) => {

    const typedChar = typed[index];

    charSpan.classList.remove(
      "correct",
      "incorrect",
      "current"
    );

    if (typedChar == null) {

      charSpan.classList.add("current");

    } else if (typedChar === charSpan.innerText) {

      charSpan.classList.add("correct");
      correctChars++;

    } else {

      charSpan.classList.add("incorrect");
      incorrectChars++;
    }

  });

  updateStats();

});

// ==========================
// UPDATE STATS
// ==========================

function updateStats() {

  const totalTyped =
    correctChars + incorrectChars;

  let accuracy = 100;

  if (totalTyped > 0) {

    accuracy =
      (correctChars / totalTyped) * 100;

  }

  accuracyEl.textContent =
    accuracy.toFixed(1) + "%";

  const minutes =
    (60 - timeLeft) / 60;

  let wpm = 0;

  if (minutes > 0) {

    wpm =
      Math.round(
        (correctChars / 5) / minutes
      );

  }

  wpmEl.textContent = wpm;

}

// ==========================
// FINISH TEST
// ==========================

function finishTest() {

  clearInterval(timer);

  typingInput.disabled = true;

  const minutes = 1;

  const finalWPM =
    Math.round(
      (correctChars / 5) / minutes
    );

  const totalTyped =
    correctChars + incorrectChars;

  const finalAccuracy =
    totalTyped > 0
      ? ((correctChars / totalTyped) * 100)
      : 100;

  alert(
    "Test Complete!\n\n" +
    "WPM: " + finalWPM +
    "\nAccuracy: " +
    finalAccuracy.toFixed(1) + "%"
  );

}

// ==========================
// RESET TEST
// ==========================

resetBtn.addEventListener("click", resetTest);

function resetTest() {

  clearInterval(timer);

  timer = null;
  started = false;

  timeLeft = 60;

  correctChars = 0;
  incorrectChars = 0;

  typingInput.value = "";
  typingInput.disabled = false;

  timerEl.textContent = "60";
  wpmEl.textContent = "0";
  accuracyEl.textContent = "100%";

  progressBar.style.width = "0%";

  loadParagraph();

}