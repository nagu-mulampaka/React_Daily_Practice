import React from "react";

const ButtonComponent = ({ children, handleIncrement }) => {
  console.log(`${children} is Rendered`);
  return (
    <div>
      <button onClick={handleIncrement}>{children}</button>
    </div>
  );
};

export default React.memo(ButtonComponent);
