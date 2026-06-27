import React, { Component } from "react";

// Types of Components
// 1. Fuctional Components
// 2. Class Componets
// component = State + UI( HTML + CSS ) + Props

// functional components with props
function UserComponent() {
  return (
    <div>
      <UserDetails name={"mulampaka nagu"} city={"Visakhapatnam"} />
    </div>
  );
}

function UserDetails(props) {
  const { name, city } = props;
  return (
    <div>
      <div>My Name is {name}</div>
      <div>Location {city}</div>
    </div>
  );
}

// Class Component
// export class UserComponent2 extends Component {
//   render() {
//     return (
//       <div>
//         <p>My Name is Mulampaka Suresh</p>
//         <p>Location Visakhapatnam</p>
//       </div>
//     );
//   }
// }

// class Component with props
export class UserComponent2 extends Component {
  render() {
    return <UserDetails2 name={"Mulampaka Suresh"} city={"visakhapatnam"} />;
  }
}

function UserDetails2(props) {
  console.log(props);
  return (
    <div>
      <div>My Name is {props.name}</div>
      <div>City is {props.city}</div>
    </div>
  );
}

export default UserComponent;
