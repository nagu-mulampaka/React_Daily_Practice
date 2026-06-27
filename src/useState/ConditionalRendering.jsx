import React, { useState } from "react";
// import "./ConditionalRendering.css";

// Component demonstrating Conditional Rendering using the useState Hook
const ConditionalRendering = () => {
  const [showData, setShowData] = useState(false);

  const handleChange = () => {
    setShowData(!showData);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Conditional Rendering Using useState</h1>

        <button className="toggle-btn" onClick={handleChange}>
          {showData ? "Hide" : "Show"}
        </button>

        {showData ? (
          <div className="message success">
            <h2>Hello, I am Nagu Mulampaka</h2>
            <p>I am from Visakhapatnam.</p>
          </div>
        ) : (
          <div className="message hidden">
            <h3>Data is Hidden</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConditionalRendering;
