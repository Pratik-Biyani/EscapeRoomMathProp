import React, { useEffect } from 'react';

const FloatingNumbers = () => {
  const generateRandomPosition = () => {
    const x = Math.random() * 100; // Random X position between 0% and 100%
    const y = Math.random() * 100; // Random Y position between 0% and 100%
    return { x, y };
  };


  const createNumbers = () => {
    const numbers = [];
    const numberCount = 50; // Number of floating numbers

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
            animationDuration: `${Math.random() * 40 + 4}s`, // Random floating speed
          }}
        >
          {number}
        </div>
      );
    }

    return numbers;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      // Optionally, you can add more numbers dynamically
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return <>{createNumbers()}</>;
};

export default FloatingNumbers;
