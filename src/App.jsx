import React from 'react';
import { useQuizStore } from './useQuizStore.js';
import QuizStartScreen from './components/QuizStartScreen.jsx';
import QuestionCard from './components/QuestionCard.jsx';
import QuizResultScreen from './components/QuizResultScreen.jsx';
import ProgressBar from './components/ProgressBar.jsx';

function App() {
  const { quizStarted, quizCompleted, currentQuestionIndex, questions } = useQuizStore();
  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="quiz-app-container">
      {!quizStarted && !quizCompleted && <QuizStartScreen />}

      {quizStarted && !quizCompleted && currentQuestion && (
        <>
          <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
          <QuestionCard question={currentQuestion} questionNumber={currentQuestionIndex + 1} />
        </>
      )}

      {quizCompleted && <QuizResultScreen />}
    </div>
  );
}

export default App;

