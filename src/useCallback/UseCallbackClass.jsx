import React, { useState } from "react";

const Title = () => {
  console.log("Title Render");
  return <h1>useCallback and React.memo Example</h1>;
};

const Count = ({ text, number }) => {
  console.log(`${text} render`);
  return (
    <h3>
      {text} : {number}
    </h3>
  );
};

const Button = ({ children, handleIncrement }) => {
  console.log(`${children} Clicked`);
  return <button onClick={handleIncrement}>{children}</button>;
};

const UseCallbackClass = () => {
  const [age, setAge] = useState(0);
  const [salary, setSalary] = useState(7000);

  const IncrementAge = () => {
    setAge(age + 1);
  };

  const IncrementSalary = () => {
    setSalary(salary + 1000);
  };

  return (
    <div>
      <Title />
      <Count text={"age"} number={age} />
      <Button handleIncrement={IncrementAge}>Increment Age</Button>
      <Count text={"salary"} number={salary} />
      <Button handleIncrement={IncrementSalary}>Increment Salary</Button>
    </div>
  );
};

export default UseCallbackClass;
