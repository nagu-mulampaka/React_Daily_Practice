import React, { useState } from "react";

const ParentComponent = () => {
  const [userDetails, setUserDetails] = useState({
    firstname: "Mulampaka",
    lastname: "Nagu",
    email: "nagumulampaka@gmail.com",
  });

  return (
    <div>
      <h1>Parrent Component</h1>
      <ChildComponent userDetails={userDetails} />
    </div>
  );
};

const ChildComponent = (props) => {
  console.log(props.userDetails);
  return (
    <div>
      <h2>Child Component</h2>
      <SubChildComponent userDetails={props.userDetails} />
    </div>
  );
};

const SubChildComponent = ({ userDetails }) => {
  return (
    <div>
      <h3>Sub Child Component</h3>
      <div>firstname: {userDetails.firstname}</div>
      <div>lastname: {userDetails.lastname}</div>
      <div>email: {userDetails.email}</div>
    </div>
  );
};

export default ParentComponent;
