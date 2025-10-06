import React from 'react';

function ProgressBar({ current, total }) {
  const progress = (current / total) * 100;

  return (
    <div className="progress-container fade-in">
      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <p className="progress-text">Question {current} of {total}</p>
    </div>
  );
}

export default ProgressBar;

