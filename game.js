let score = 0;
let currentQuestion = 0;

const questions = [
  { word: "cat", missing: "c_t", options: ["a", "q"], image: "cat.png" },
  { word: "dog", missing: "d_g", options: ["o", "e"], image: "dog.jpg" },
  { word: "fish", missing: "f_sh", options: ["i", "l"], image: "fish.png" }
];

function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").innerText = `Fill in: ${q.missing}`;
  
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.onclick = () => checkAnswer(option);
    optionsDiv.appendChild(btn);
  });

  document.getElementById("feedback").innerText = "";
  document.getElementById("wordImage").style.display = "none";
}

function checkAnswer(choice) {
  const q = questions[currentQuestion];
  if (choice === q.word[q.missing.indexOf("_")]) {
    score++;
    document.getElementById("feedback").innerText = "✅ Correct!";
  } else {
    document.getElementById("feedback").innerText = `❌ Oops! It's spelled "${q.word}".`;
  }

  document.getElementById("score").innerText = `Score: ${score}`;
  
  // show image always after answering
  const img = document.getElementById("wordImage");
  img.src = q.image;
  img.style.display = "block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion >= questions.length) {
    document.getElementById("question").innerText = "🎉 Game Over!";
    document.getElementById("options").innerHTML = "";
    document.getElementById("feedback").innerText = `Your final score: ${score}`;
    document.getElementById("wordImage").style.display = "none";
  } else {
    loadQuestion();
  }
}

// load first question
window.onload = loadQuestion;
