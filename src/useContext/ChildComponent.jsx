import React from "react";
import SubChildComponent from "./SubChildComponent";

const ChildComponent = () => {
  return (
    <div className="child-container">
      <h2>This is the Child Component</h2>
      <SubChildComponent />
    </div>
  );
};

export default ChildComponent;
