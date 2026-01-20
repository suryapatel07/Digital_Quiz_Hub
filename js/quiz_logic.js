/* ================= TIMER ================= */
let totalTime = 15 * 60; // 15 minutes
const timeDisplay = document.getElementById("time");

const timer = setInterval(() => {
  let minutes = Math.floor(totalTime / 60);
  let seconds = totalTime % 60;

  timeDisplay.textContent =
    `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;

  totalTime--;

  if (totalTime < 0) {
    clearInterval(timer);
    alert("Time is up! Quiz submitted.");
    window.location.href = "result.html";
  }
}, 1000);

/* ================= QUESTIONS ================= */
let currentQuestion = 0;
const totalQuestions = document.querySelectorAll(".q-btn").length;
const qButtons = document.querySelectorAll(".q-btn");

function showQuestion(index) {
  qButtons.forEach(btn => btn.classList.remove("active"));
  qButtons[index].classList.add("active");
  currentQuestion = index;
}

/* Question click */
qButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    showQuestion(index);
  });
});

/* ================= NAVIGATION ================= */
document.getElementById("nextBtn").addEventListener("click", () => {
  if (currentQuestion < totalQuestions - 1) {
    showQuestion(currentQuestion + 1);
  }
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentQuestion > 0) {
    showQuestion(currentQuestion - 1);
  }
});

/* ================= ANSWER TRACK ================= */
const options = document.querySelectorAll(".form-check-input");

options.forEach(opt => {
  opt.addEventListener("change", () => {
    qButtons[currentQuestion].classList.add("answered");
  });
});
