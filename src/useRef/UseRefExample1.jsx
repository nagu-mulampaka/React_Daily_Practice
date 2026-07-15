import React, { useEffect, useRef, useState } from "react";

const UseRefExample1 = () => {
  const [firstname, setFirstName] = useState("");
  const renderCount = useRef(1);
  //   const [renderCount, setRenderCount] = useState(1);

  //   useEffect(()=>{
  //     setRenderCount((prevRender) => setRenderCount(prevRender +1));
  //   })

  useEffect(() => {
    renderCount.current = renderCount.current + 1;
  });

  return (
    <div>
      <input
        type="text"
        name="firstname"
        id="firstname"
        onChange={(e) => {
          setFirstName(e.target.value);
        }}
      />
      <h4>Typing... {firstname}</h4>
      {/* <h5>Component Render {renderCount} times</h5> */}
      <h5>Component Render {renderCount.current} times</h5>
    </div>
  );
};

export default UseRefExample1;
