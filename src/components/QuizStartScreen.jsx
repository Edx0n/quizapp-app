import React from 'react';
import { useQuizStore } from '../useQuizStore.js';

function QuizStartScreen() {
  const startQuiz = useQuizStore((state) => state.startQuiz);

  return (
    <div className="quiz-start-screen fade-in">
      <h1>🧠 Quiz Time! 🚀</h1>
      <h2>Test your knowledge with our fun quiz.</h2>
      <p>Answer questions, track your score, and challenge yourself!</p>
      <button className="button start-button" onClick={startQuiz}>
        Start Quiz
      </button>
    </div>
  );
}

export default QuizStartScreen;

