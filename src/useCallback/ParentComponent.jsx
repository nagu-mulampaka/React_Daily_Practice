import React, { useState, useCallback } from "react";
import CountComponent from "./CountComponent";
import TitleComponent from "./TitleComponent";
import ButtonComponent from "./ButtonComponent";

const ParentComponent = () => {
  const [age, setAge] = useState(0);
  const [salary, setSalary] = useState(10000);

  const incrementAge = useCallback(() => {
    setAge(age + 1);
  }, [age]);

  const incrementSalary = useCallback(() => {
    setSalary(salary + 1000);
  }, [salary]);

  return (
    <div>
      <TitleComponent />
      <CountComponent text={"age"} number={age} />
      <ButtonComponent handleIncrement={incrementAge}>
        Increment Age
      </ButtonComponent>
      <CountComponent text={"salary"} number={salary} />
      <ButtonComponent handleIncrement={incrementSalary}>
        Increment Salary
      </ButtonComponent>
    </div>
  );
};

export default ParentComponent;
