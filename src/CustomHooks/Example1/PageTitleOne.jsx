import React, { useState } from "react";
import usePageTitle from "./usePageTitle";

const PageTitleOne = () => {
  const [count, setCount] = useState(0);
  usePageTitle(count);
  return (
    <div>
      <h1>PageTitleOne</h1>
      <button onClick={() => setCount(count + 1)}>Count - {count}</button>
    </div>
  );
};

export default PageTitleOne;
