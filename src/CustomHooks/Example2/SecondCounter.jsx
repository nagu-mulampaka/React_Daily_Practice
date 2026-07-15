import useCounter from "./useCounter";

const SecondCounter = () => {
  const [count, IncrementCount, DecrementCount, resetCount] = useCounter();
  return (
    <div>
      <h1>SecondCounter</h1>
      <h2>count : {count}</h2>
      <div>
        <button onClick={IncrementCount}>Increment</button>
        <button onClick={DecrementCount}>Decrement</button>
        <button onClick={resetCount}>Reset</button>
      </div>
    </div>
  );
};

export default SecondCounter;
