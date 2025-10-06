import React from 'react';
import { useQuizStore } from '../useQuizStore.js';

function QuizResultScreen() {
  const { score, questions, resetQuiz } = useQuizStore();
  const totalQuestions = questions.length;
  const percentage = (score / totalQuestions) * 100;

  return (
    <div className="quiz-result-screen fade-in">
      <h1>🎉 Quiz Completed! 🎉</h1>
      <h2>Your Score: <strong>{score} / {totalQuestions}</strong></h2>
      <p>You answered {percentage.toFixed(0)}% of the questions correctly.</p>
      <button className="button restart-button" onClick={resetQuiz}>
        Try Again!
      </button>
    </div>
  );
}

export default QuizResultScreen;

