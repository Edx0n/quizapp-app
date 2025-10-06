import React, { useEffect, useCallback } from 'react';
import { useQuizStore } from '../useQuizStore.js';

function QuestionCard({ question, questionNumber }) {
  const {
    selectedAnswerIndex,
    selectAnswer,
    submitAnswer,
    questions,
    currentQuestionIndex,
  } = useQuizStore();

  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleOptionClick = useCallback((index) => {
    selectAnswer(index);
  }, [selectAnswer]);

  const handleSubmit = useCallback(() => {
    if (selectedAnswerIndex !== null) {
      submitAnswer();
    }
  }, [selectedAnswerIndex, submitAnswer]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      // Keyboard shortcuts for options 1-4
      if (event.key >= '1' && event.key <= '4') {
        const optionIndex = parseInt(event.key, 10) - 1;
        if (optionIndex < question.options.length) {
          handleOptionClick(optionIndex);
        }
      }
      // Keyboard shortcut for Enter to submit/next
      if (event.key === 'Enter' && selectedAnswerIndex !== null) {
        event.preventDefault(); // Prevent default browser behavior (e.g., form submission)
        handleSubmit();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleOptionClick, handleSubmit, question.options.length, selectedAnswerIndex]);

  return (
    <div className="question-card fade-in">
      <h2 className="question-text">{questionNumber}. {question.questionText}</h2>
      <div className="options-grid">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={`button option-button ${selectedAnswerIndex === index ? 'selected' : ''}`}
            onClick={() => handleOptionClick(index)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="next-button-container">
        <button
          className="button"
          onClick={handleSubmit}
          disabled={selectedAnswerIndex === null}
        >
          {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
}

export default QuestionCard;

