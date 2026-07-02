import React from "react";
import { useState } from "react";
import ChildComponent from "./ChildComponent";

const ParentComponent = () => {
  const userObject = {
    name: "Mulampaka Nagu",
    email: "nagumulampaka@gmail.com",
    city: "Visakhapatnam",
    course: "Java Full Stack Development",
  };

  const [userDetails, setUserDetails] = useState(userObject);
  return (
    <div>
      <h1>ParentComponent</h1>
      <ChildComponent userDetails={userDetails} />
    </div>
  );
};

export default ParentComponent;
