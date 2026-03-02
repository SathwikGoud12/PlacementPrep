import React, { useState, useMemo } from "react";

const ExpensiveCalculation = () => {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);

  const slowFunction = (num) => {
    console.log("Calculating...");
    for (let i = 0; i < 1000000000; i++) {}
    return num * 2;
  };

  const result = useMemo(() => {
    return slowFunction(number);
  }, [number]);

  const themeStyles = {
    backgroundColor: dark ? "black" : "white",
    color: dark ? "white" : "black",
    padding: "20px",
    marginTop: "10px",
  };

  return (
    <div>
      <h2>Expensive Calculation</h2>

      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />

      <h3>Result: {result}</h3>

      <button onClick={() => setDark((prev) => !prev)}>Toggle Theme</button>

      <div style={themeStyles}>Theme Box</div>
    </div>
  );
};

export default ExpensiveCalculation;
