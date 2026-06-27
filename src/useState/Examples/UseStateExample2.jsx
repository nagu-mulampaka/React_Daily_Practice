import React, { useState } from "react";
// import "./UseStateExample2.css";

const UseStateExample2 = () => {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const changeFirstName = (e) => {
  //   console.log(e.target.value);
  //   setFirstName(e.target.value);
  // };

  // const changeEmail = (e) => {
  //   setEmail(e.target.value);
  // };

  // const changePassword = (e) => {
  //   setPassword(e.target.value);
  // };

  // const handleInputChange = (e, name) => {
  //   console.log(e.target.value, name);
  //   if (name == "firstName") {
  //     setFirstName(e.target.value);
  //   } else if (name == "email") {
  //     setEmail(e.target.value);
  //   } else if (name == "password") {
  //     setPassword(e.target.value);
  //   }
  // };

  const handleEvent = (e) => {
    e.preventDefault();
    let userObj = {
      firstName: firstName,
      email: email,
      password: password,
    };
    console.log(userObj);
  };

  return (
    <div className="main-container">
      <div className="heading-container">
        <h2 className="heading">Form Handling Example Using UseState Hook</h2>
      </div>
      <form action="" onSubmit={handleEvent}>
        <div className="form-inputs">
          <input
            type="text"
            name="firstname"
            placeholder="enter your name"
            id="firstname"
            value={firstName}
            // onChange={changeFirstName}
            // onChange={(e) => handleInputChange(e, "firstName")}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div className="form-inputs">
          <input
            type="email"
            name="email"
            placeholder="enter your email"
            id="email"
            value={email}
            // onChange={changeEmail}
            // onChange={(e) => handleInputChange(e, "email")}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-inputs">
          <input
            type="password"
            name="password"
            placeholder="enter your password"
            id="password"
            value={password}
            // onChange={changePassword}
            // onChange={(e) => handleInputChange(e, "password")}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="form-button">
          <button>SUBMIT</button>
        </div>
      </form>
    </div>
  );
};

export default UseStateExample2;
