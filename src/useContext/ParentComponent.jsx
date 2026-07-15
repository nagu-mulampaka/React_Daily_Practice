import React from "react";
import ChildComponent from "./ChildComponent";
// import "./Style.css";

const ParentComponent = () => {
  return (
    <div className="parent-container">
      <h1>This is the Parent Component</h1>
      <ChildComponent />
    </div>
  );
};

export default ParentComponent;
