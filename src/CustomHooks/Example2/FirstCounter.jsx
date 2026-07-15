import useCounter from "./useCounter";

const FirstCounter = () => {
  const [count, IncrementCount, DecrementCount, resetCount] = useCounter(10);
  return (
    <div>
      <h1>FirstCounter</h1>
      <h2>count : {count}</h2>
      <div>
        <button onClick={IncrementCount}>Increment</button>
        <button onClick={DecrementCount}>Decrement</button>
        <button onClick={resetCount}>Reset</button>
      </div>
    </div>
  );
};

export default FirstCounter;
