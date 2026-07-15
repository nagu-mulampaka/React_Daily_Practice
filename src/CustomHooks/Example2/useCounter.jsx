import { useState } from "react";

const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue);

  const IncrementCount = () => {
    setCount(count + 1);
  };

  const DecrementCount = () => {
    setCount(count - 1);
  };

  const resetCount = () => {
    setCount(initialValue);
  };

  return [count, IncrementCount, DecrementCount, resetCount];
};

export default useCounter;
