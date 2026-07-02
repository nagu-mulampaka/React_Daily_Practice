import React, { useEffect, useState } from "react";

/**
 * Topics to be covered:
 * 1. What is useEffect Hook and why we need it?
 * 2. Signature of useEffect
 * 3. Dependency list and it's usage.
 * 4. working of useEffect in Updating / unmounting phase.
 */

// Signature of useEffect
// useEffect(callback, dependencyList)
// mounting, updating, unmounting.

// 1st render count = [10]
// 2nd render count = [11]

const UseEffectClass1 = () => {
  const [count, setCount] = useState(10); // 11
  const [age, setAge] = useState(23); // 23

  // increment count (2nd render)
  // increment age (3rd render)

  useEffect(() => {
    console.log("Count is changed");
  }, [count]);
  // 1st render = [10]
  // 2st render = [11]
  // 3rd render = [11]

  useEffect(() => {
    console.log("Age is changed");
  }, [age]);
  // 1st render = [23]
  // 1st render = [23]
  // 3rd render = [24]

  useEffect(() => {
    console.log("Both age and count is changed");
  }, [count, age]);
  // 1st render = [10, 23]
  // 2st render = [11, 23]
  // 3rd render = [11, 24]

  return (
    <div>
      <h1>useEffect Class</h1>
      <h2>Count: {count}</h2>
      <h2>Age: {age}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setAge(age + 1)}>Increment Age</button>
    </div>
  );
};

export default UseEffectClass1;
