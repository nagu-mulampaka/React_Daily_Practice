import React from "react";
import SubChildComponent from "./SubChildComponent";

const ChildComponent = (props) => {
  return (
    <div>
      <h2>ChildComponent</h2>
      <SubChildComponent userDetails={props.userDetails} />
    </div>
  );
};

export default ChildComponent;
