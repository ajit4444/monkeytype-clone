let wordsDiv = document.getElementById("words");
let input = document.getElementById("input");
let timeEl = document.getElementById("time");
let wpmEl = document.getElementById("wpm");
let accEl = document.getElementById("acc");

let time = 60;
let index = 0;
let correct = 0;
let total = 0;
let started = false;

function loadWords() {
  wordsDiv.innerHTML = "";
  wordsList.forEach((w, i) => {
    let span = document.createElement("span");
    span.innerText = w + " ";
    if (i === 0) span.classList.add("active");
    wordsDiv.appendChild(span);
  });
}

input.addEventListener("input", () => {
  if (!started) startTimer();

  let spans = wordsDiv.children;
  let word = wordsList[index];

  if (input.value.endsWith(" ")) {
    total++;
    if (input.value.trim() === word) {
      spans[index].classList.add("correct");
      correct++;
    } else {
      spans[index].classList.add("wrong");
    }

    spans[index].classList.remove("active");
    index++;
    if (spans[index]) spans[index].classList.add("active");
    input.value = "";

    updateStats();
  }
});

function startTimer() {
  started = true;
  let interval = setInterval(() => {
    time--;
    timeEl.innerText = time;
    if (time === 0) clearInterval(interval);
  }, 1000);
}

function updateStats() {
  wpmEl.innerText = correct;
  accEl.innerText = total ? Math.round((correct / total) * 100) : 100;
}

document.addEventListener("keydown", e => {
  if (e.key === "Tab") location.reload();
});

loadWords();