import React, { useState } from "react";

const initialValue = 0;

const UseStateClass1 = () => {
  const [count, setCount] = useState(0);

  //   const Increment = () => {
  //     setCount(count + 1);
  //   };
  //   const Decrement = () => {
  //     setCount(count - 1);
  //   };
  //   const Reset = () => {
  //     setCount(initialValue);
  //   };

  const Increment = () => {
    setCount((PrevCount) => PrevCount + 1);
    setCount((PrevCount) => PrevCount + 1);
  };

  const Decrement = () => {
    setCount((PrevCount) => PrevCount - 1);
    setCount((PrevCount) => PrevCount - 1);
  };

  const Reset = () => {
    setCount(initialValue);
  };

  return (
    <div>
      <h1>count : {count}</h1>
      <button onClick={Increment}>Increment</button>
      <button onClick={Decrement}>Decrement</button>
      <button onClick={Reset}>Reset</button>
    </div>
  );
};

export default UseStateClass1;
