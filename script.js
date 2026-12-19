const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuButton.textContent = open ? "✕" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  }));
}
document.getElementById("year").textContent = new Date().getFullYear();

let selectedAnswer = null;
const options = [...document.querySelectorAll(".quiz-option")];
const checkButton = document.getElementById("check-answer");
const feedback = document.querySelector(".quiz-feedback");
options.forEach(option => option.addEventListener("click", () => {
  options.forEach(item => item.classList.remove("selected", "correct", "wrong"));
  option.classList.add("selected");
  selectedAnswer = option.dataset.answer;
  checkButton.disabled = false;
  feedback.textContent = "Ready? Check your answer.";
}));
checkButton.addEventListener("click", () => {
  if (!selectedAnswer) return;
  options.forEach(item => {
    if (item.dataset.answer === "jupiter") item.classList.add("correct");
    else if (item.dataset.answer === selectedAnswer) item.classList.add("wrong");
  });
  feedback.textContent = selectedAnswer === "jupiter"
    ? "That's right! Jupiter completes one rotation in about 10 hours."
    : "Not quite. Jupiter has the shortest day of all the planets, at about 10 hours.";
  checkButton.disabled = true;
});
document.getElementById("reveal-puzzle").addEventListener("click", event => {
  const answer = document.getElementById("puzzle-answer");
  answer.hidden = !answer.hidden;
  event.currentTarget.innerHTML = answer.hidden ? 'Reveal the answer <span>↗</span>' : 'Hide the answer <span>↑</span>';
});
