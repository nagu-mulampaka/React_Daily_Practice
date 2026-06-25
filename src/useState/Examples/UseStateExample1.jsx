import React, { useState } from "react";

// Conditional Rendering Example Using useState
const UseStateExample1 = () => {
  const [showData, setShowData] = useState(false);
  const handleChange = () => {
    setShowData(!showData);
  };
  return (
    <div>
      <h1>Conditional Rendering Example Using useState</h1>
      <button onClick={handleChange}>{showData ? "hide" : "show"}</button>
      {/* {showData && (
        <div className="container">
          <h2>Hello I am Nagu Mulampaka i am from Visakhapatnam</h2>
        </div>
      )} */}
      {showData ? (
        <div>
          <h1>Hello I am Nagu Mulampaka i am from Visakhapatnam</h1>
        </div>
      ) : (
        <h3>Data is Hidden</h3>
      )}
    </div>
  );
};

export default UseStateExample1;
