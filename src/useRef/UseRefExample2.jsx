import React, { useEffect, useRef, useState } from "react";

const UseRefExample2 = () => {
  const [firstName, setFirstName] = useState("");
  const inputDom = useRef("");

  useEffect(() => {
    console.log(inputDom);
  });

  const focus = () => {
    inputDom.current.focus();
    inputDom.current.value = "write something here";
  };

  return (
    <div>
      <input
        ref={inputDom}
        type="text"
        name="firstname"
        id="firstname"
        onChange={(e) => setFirstName(e.target.value)}
      />
      <h3>Typing... {firstName}</h3>
      <button onClick={focus}>focus</button>
    </div>
  );
};

export default UseRefExample2;
