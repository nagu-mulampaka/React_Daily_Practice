import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";

const SubChildComponent = () => {
  const data = useContext(UserContext);
  return (
    <div className="subchild-container">
      <h3>This is the Sub Child Component</h3>
      <hr />
      <ul>
        {data.map((eachObject, index) => {
          const { username, email, city, course } = eachObject;
          return (
            <li key={index}>
              <div className="user-name">username: @{username}</div>
              <div className="user-details">email: {email}</div>
              <div className="user-details">city: {city}</div>
              <div className="user-details">course: {course}</div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SubChildComponent;
