import React from "react";
//import "./PropsExample1.css";
import data from "./data";
// console.log(data);

const PropsExample1 = () => {
  return (
    <main className="container">
      <div className="comments-container">
        {data.map((eachComment) => {
          const { id, email, name, body } = eachComment;
          return (
            <ListComponent
              key={id}
              id={id}
              email={email}
              name={name}
              body={body}
            />
          );
        })}
      </div>
    </main>
  );
};

const ListComponent = ({ id, name, email, body }) => {
  return (
    // const {id, name, email, body} = props;
    <li className="comment">
      <div className="comments-header">
        <h3 className="email">{email}</h3>
        <h3 className="name">{name}</h3>
      </div>
      <p className="message">{body}</p>
    </li>
  );
};

export default PropsExample1;
