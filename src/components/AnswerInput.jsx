// src/components/AnswerInput.jsx
import React from 'react';

const AnswerInput = ({ userAnswer, onAnswerChange, disabled }) => {
  return (
    <input
      type="number"
      value={userAnswer}
      onChange={onAnswerChange}
      className="input"
      disabled={disabled}
      placeholder="Enter your answer"
    />
  );
};

export default AnswerInput;
