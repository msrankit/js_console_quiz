// Simple JavaScript Quiz Game

// Step 1: Define questions and answers
const quizData = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Who is known as the father of computers?", answer: "charles babbage" }
];

// Step 2: Function to run the quiz
function startQuiz() {
  let score = 0; // score counter

  alert("Welcome to the JavaScript Quiz Game!");

  // Step 3: Loop through each question
  for (let i = 0; i < quizData.length; i++) {
    const userAnswer = prompt(quizData[i].question);

    // if user pressed cancel
    if (userAnswer === null) {
      alert("Quiz cancelled!");
      return;
    }

    // Clean and compare answer
    const cleanedAnswer = userAnswer.toLowerCase().trim();

    if (cleanedAnswer === quizData[i].answer) {
      alert("Correct! 🎉");
      score++;
    } else {
      alert(`Wrong ❌\nCorrect Answer: ${quizData[i].answer}`);
    }
  }

  // Step 4: Show final score
  alert(`Quiz Completed!\nYour final score is: ${score} / ${quizData.length}`);
}

// Step 5: Start the quiz
startQuiz();
