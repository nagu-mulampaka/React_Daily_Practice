import React, { useEffect, useState } from "react";

const UseEffectClass2 = () => {
  const [count, setCount] = useState(10);
  const [toogle, setToogle] = useState(true);
  const [pageWidth, setPageWidth] = useState(window.innerWidth);

  useEffect(() => {
    const resizeHandler = () => {
      setPageWidth(window.innerWidth);
    };
    window.addEventListener("resize", resizeHandler);
    console.log("Hello i am commimg from useEffect Hook", count);
    return () => {
      console.log("i am removing");
      window.removeEventListener("resize", resizeHandler);
    };
  });

  return (
    <div>
      <h1>UseEffect Example Class</h1>
      <h1>{pageWidth}</h1>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <h1 onClick={() => setToogle(!toogle)}>{toogle ? "open" : "close"}</h1>
    </div>
  );
};

export default UseEffectClass2;
