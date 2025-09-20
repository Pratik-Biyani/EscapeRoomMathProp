// src/components/Feedback.jsx
import React from 'react';

const Feedback = ({ feedback, isAnswered }) => {
  return (
    <div className="feedback">
      {feedback && (
        <div className={isAnswered ? 'correct' : 'incorrect'}>
          {feedback}
        </div>
      )}
    </div>
  );
};

export default Feedback;
