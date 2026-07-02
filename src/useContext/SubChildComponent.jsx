import React from "react";

const SubChildComponent = ({ userDetails }) => {
  return (
    <div>
      <h3>SubChildComponent</h3>
      <h3>User Details</h3>
      <div>name: {userDetails.name}</div>
      <div>email: {userDetails.email}</div>
      <div>city: {userDetails.city}</div>
      <div>course: {userDetails.course}</div>
    </div>
  );
};

export default SubChildComponent;
