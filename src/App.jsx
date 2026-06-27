import React from "react";
import CounterApp from "./useState/CounterApp";
import UseStateClass1 from "./useState/UseStateClass1";
import UseStateClass2 from "./useState/UseStateClass2";
import UseStateExample1 from "./useState/Examples/UseStateExample1";
import ConditionalRendering from "./useState/ConditionalRendering";
import UseStateExample2 from "./useState/Examples/UseStateExample2";
import PropsExample1 from "./Props/PropsExample1";
import ToDoList from "./useState/Examples/ToDoList";
import UseEffectClass1 from "./useEffect/UseEffectClass1";
import UserComponent, { UserComponent2 } from "./Components/ComponentsClass";

const App = () => {
  return (
    <div>
      <ToDoList />
    </div>
  );
};

export default App;
