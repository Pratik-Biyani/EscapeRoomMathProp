import React, { useState, useEffect } from 'react';
import './styles.css';
import Question from './components/Question';
import AnswerInput from './components/AnswerInput';
import Feedback from './components/Feedback';
import Button from './components/Button';

// Mocking phrases for wrong answers
const mockingPhrases = [
  "That answer is like your last app: crashes on launch and doesn’t do anything useful.",

  "Even my pet hamster could come up with a more accurate answer... and he’s not even an engineer.",

  "You’re the kind of engineer who uses duct tape and hope as a design strategy.",

  "If that answer was a product, it’d be in the ‘return’ pile with a big ‘Do Not Sell’ sticker.",

  "You’re one ‘null pointer exception’ away from bringing down an entire system.",

  "That’s the kind of answer I’d expect from someone who thinks ‘debugging’ is just hitting ‘Ctrl+Z’.",

  "That answer is so far off, even your GPS wouldn’t help you find your way back to reality.",

  "If answers were buildings, that one would be condemned by the city for being structurally unsound.",

  "You didn’t just make a mistake, you created an entirely new category of failure.",

  "If I wanted an answer that wrong, I’d just ask your code to do it for me. It’s probably just as clueless."
];

const generateNumbers = () => {
  return Array.from({ length: 7 }, () => Math.floor(Math.random() * 99) + 1);
};

const generateOperators = () => {
  return Array.from({ length: 6 }, () => (Math.random() > 0.5 ? '+' : '-'));
};

const generateEquation = () => {
  const numbers = generateNumbers();
  const operators = generateOperators();

  let equation = `${numbers[0]}`;
  let correctAnswer = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    equation += ` ${operators[i - 1]} ${numbers[i]}`;
    correctAnswer = operators[i - 1] === '+'
      ? correctAnswer + numbers[i]
      : correctAnswer - numbers[i];
  }

  return {
    equation,
    correctAnswer,
  };
};

const FloatingNumbers = () => {
  const generateRandomPosition = () => {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    return { x, y };
  };

  const createNumbers = () => {
    const numbers = [];
    const numberCount = 20;

    for (let i = 0; i < numberCount; i++) {
      const number = Math.floor(Math.random() * 99) + 1;
      const { x, y } = generateRandomPosition();
      numbers.push(
        <div
          key={i}
          className="number"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            animationDuration: `${Math.random() * 4 + 4}s`,
          }}
        >
          {number}
        </div>
      );
    }

    return numbers;
  };

  useEffect(() => {
    const interval = setInterval(() => {}, 2000);
    return () => clearInterval(interval);
  }, []);

  return <>{createNumbers()}</>;
};

const App = () => {
  const [question, setQuestion] = useState(generateEquation());
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [mockingPhrase, setMockingPhrase] = useState('');
  
  const handleAnswerChange = (e) => {
    setUserAnswer(e.target.value);
  };

  const handleSubmitAnswer = () => {
    if (parseInt(userAnswer) === question.correctAnswer) {
      setFeedback('Correct!');
      setIsAnswered(true);
      document.body.classList.add('correct');
      document.body.classList.remove('incorrect');

      // Reset background color after 2 seconds
      setTimeout(() => {
        document.body.classList.remove('correct');
      }, 2000);
    } else {
      setFeedback('Incorrect! Try again.');
      setIsAnswered(false);
      setMockingPhrase(mockingPhrases[Math.floor(Math.random() * mockingPhrases.length)]); // Random mocking phrase
      document.body.classList.add('incorrect');
      document.body.classList.remove('correct');

      // Reset background color after 2 seconds
      setTimeout(() => {
        document.body.classList.remove('incorrect');
      }, 4000);
    }

    // Hide mocking phrase after 2 seconds
      setTimeout(() => {
        setMockingPhrase('');
      }, 5000);
  };

  const handleNextQuestion = () => {
    setQuestion(generateEquation());
    setUserAnswer('');
    setFeedback('');
    setIsAnswered(false);
    setMockingPhrase(''); // Clear mocking phrase
    document.body.classList.remove('correct', 'incorrect');
  };

  return (
    <div className="container">
      <FloatingNumbers />
      <h1>Math Quiz</h1>
      <Question question={question.equation} />
      <AnswerInput 
        userAnswer={userAnswer} 
        onAnswerChange={handleAnswerChange} 
        disabled={isAnswered} 
      />
      <Feedback feedback={feedback} isAnswered={isAnswered} />
      {mockingPhrase && (
        <div className="mocking-popup">
          {mockingPhrase}
        </div>
      )}
      <Button 
        text={isAnswered ? "Next Question" : "Submit Answer"} 
        onClick={isAnswered ? handleNextQuestion : handleSubmitAnswer} 
      />
    </div>
  );
};

export default App;
