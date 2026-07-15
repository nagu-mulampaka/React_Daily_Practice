import React from "react";

const TitleComponent = () => {
  console.log("Title Rendered");
  return (
    <div>
      <h1>ReactJS useCallback and React.memo Example</h1>
    </div>
  );
};

export default React.memo(TitleComponent);
