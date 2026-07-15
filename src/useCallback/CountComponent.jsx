import React from "react";

const CountComponent = ({ text, number }) => {
  console.log("Count Rendered");
  return (
    <div>
      <h3>
        {text} : {number}
      </h3>
    </div>
  );
};

export default React.memo(CountComponent);
