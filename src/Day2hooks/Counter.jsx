import React, { useState } from "react";

const SmartCounter = () => {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([0]);

  const handleIncrement = () => {
    setCount((prev) => {
      const newValue = prev + 1;

      // update history using functional update
      setHistory((prevHistory) => [...prevHistory, newValue]);

      return newValue;
    });
  };

  const handleDecrement = () => {
    setCount((prev) => {
      const newValue = prev - 1;

      setHistory((prevHistory) => [...prevHistory, newValue]);

      return newValue;
    });
  };

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>

      <h3>History:</h3>
      <ul>
        {history.map((value, index) => (
          <li key={index}>{value}</li>
        ))}
      </ul>
    </div>
  );
};

export default SmartCounter;