import React, { useState } from "react";
// import "./CounterApp.css";

const initialValue = 0;

const CounterApp = () => {
  const [count, setCount] = useState(0);

  //   const incrementCount = () => {
  //     setCount(count + 1);
  //   };
  //   const decrementCount = () => {
  //     setCount(count - 1);
  //   };
  //   const resetCount = () => {
  //     setCount(initialValue);
  //   };

  return (
    <div className="main-container">
      <div className="counter-container">
        <h2 className="heading">Counter App Using ReactJS</h2>
        <div className="main-counter">
          <div className="counter">
            <h2>Count {count}</h2>
          </div>
        </div>
        <div className="button-container">
          <button onClick={() => setCount(count + 1)} className="button">
            Increment
          </button>
          <button onClick={() => setCount(count - 1)} className="button">
            Decrement
          </button>
          <button onClick={() => setCount(initialValue)} className="button">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default CounterApp;
