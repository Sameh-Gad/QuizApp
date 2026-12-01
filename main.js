// ==== Elements ====
const el = {
  countSpan: document.querySelector(".count span"),
  bulletsContainer: document.querySelector(".bullets .spans"),
  quizArea: document.querySelector(".quiz-area"),
  answersArea: document.querySelector(".answers-area"),
  submitBtn: document.querySelector(".submit-button"),
  resultsDiv: document.querySelector(".results"),
  countdownEl: document.querySelector(".countdown"),
  progressBar: document.querySelector(".progress-bar")
};

// ==== State ====
const state = {
  currentIndex: 0,
  rightAnswers: 0,
  questions: [],
  answered: false,
  countdownInterval: null
};

// ==== Fetch Questions ====
const getQuestions = async () => {
  try {
    const res = await fetch("questions.json");
    if (!res.ok) throw new Error("Failed to load questions");
    state.questions = await res.json();

    el.countSpan.textContent = state.questions.length;
    createBullets(state.questions.length);
    showQuestion();
    startCountdown(30);
  } catch (err) {
    el.quizArea.textContent = err.message;
  }
};

// ==== Bullets ====
const createBullets = num => {
  el.bulletsContainer.innerHTML = "";
  for (let i = 0; i < num; i++) {
    const span = document.createElement("span");
    if (i === 0) span.className = "on";
    el.bulletsContainer.appendChild(span);
  }
};

const updateBullets = () =>
  el.bulletsContainer.querySelectorAll("span")
  .forEach((span, i) => span.classList.toggle("on", i === state.currentIndex));

// ==== Show Question ====
const showQuestion = () => {
  state.answered = false;
  const q = state.questions[state.currentIndex];

  el.quizArea.innerHTML = `<h2>${q.title}</h2>`;
  el.answersArea.innerHTML = "";

  [1,2,3,4].forEach(i => {
    const ansDiv = document.createElement("div");
    ansDiv.className = "answer";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "question";
    input.id = `answer_${i}`;
    input.dataset.answer = q[`answer_${i}`];

    // Auto-check first input
    if (i === 1) input.checked = true;

    const label = document.createElement("label");
    label.htmlFor = input.id;
    label.textContent = q[`answer_${i}`];

    ansDiv.append(input, label);
    el.answersArea.appendChild(ansDiv);

    ansDiv.onclick = () => {
      if (!state.answered) input.checked = true;
    };
  });

  updateBullets();
};

// ==== Check Answer ====
const checkAnswer = () => {
  if (state.answered) return;
  state.answered = true;

  const selected = el.answersArea.querySelector('input[name="question"]:checked');
  const right = state.questions[state.currentIndex].right_answer;
  if (selected.dataset.answer === right) state.rightAnswers++;

  el.answersArea.querySelectorAll(".answer").forEach(a => {
    a.classList.remove("correct", "wrong");
    const input = a.querySelector("input");
    if (input.dataset.answer === right) a.classList.add("correct");
    else if (input.checked && input.dataset.answer !== right) a.classList.add("wrong");
  });

  el.progressBar.style.width = `${((state.currentIndex + 1) / state.questions.length) * 100}%`;

  setTimeout(nextQuestion, 1000);
};

// ==== Countdown ====
const formatTime = sec => `${String(Math.floor(sec/60)).padStart(2,"0")}:${String(sec%60).padStart(2,"0")}`;

const startCountdown = seconds => {
  clearInterval(state.countdownInterval);
  let time = seconds;
  el.countdownEl.textContent = formatTime(time);

  state.countdownInterval = setInterval(() => {
    time--;
    el.countdownEl.textContent = formatTime(Math.max(time, 0));
    if (time <= 0) checkAnswer();
  }, 1000);
};

// ==== Next Question ====
const nextQuestion = () => {
  clearInterval(state.countdownInterval);
  state.currentIndex++;
  if (state.currentIndex < state.questions.length) {
    showQuestion();
    startCountdown(30);
  } else showResults();
};

// ==== Show Results ====
const showResults = () => {
  [el.quizArea, el.answersArea, el.submitBtn,el.countdownEl, document.querySelector(".bullets"), document.querySelector(".progress-container")]
    .forEach(e => e.remove());

  const total = state.questions.length;
  const right = state.rightAnswers;
  const msg = right === total ? `<span class="perfect">Perfect</span> - All Correct!`
  : right > total/2 ? `<span class="good">Good</span> - ${right} of ${total}`
  : `<span class="bad">Bad</span> - ${right} of ${total}`;

  el.resultsDiv.innerHTML = msg;
};

// ==== Init ====
el.submitBtn.addEventListener("click", checkAnswer);
getQuestions();
