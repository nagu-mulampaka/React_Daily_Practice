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
import UseEffectClass2 from "./useEffect/UseEffectClass2";
import UseEffectExample1 from "./useEffect/Examples/UseEffectExample1";
import APIDataFetch from "./useEffect/Examples/APIDataFetch";
// import ParentComponent from "./useContext/UseContextClass";
import SubChildComponent from "./useContext/SubChildComponent";
// import ParentComponent from "./useContext/ParentComponent";
import UseReducerExample1 from "./useReducer/UseReducerExample1";
import UseReducerExample2 from "./useReducer/UseReducerExample2";
import UseRefExample1 from "./useRef/UseRefExample1";
import UseRefExample2 from "./useRef/UseRefExample2";
import UseMemoExample from "./useMemo/UseMemoExample";
import UseCallbackClass from "./useCallback/UseCallbackClass";
import ParentComponent from "./useCallback/ParentComponent";
import PageTitleOne from "./CustomHooks/Example1/PageTitleOne";
import PageTitleTwo from "./CustomHooks/Example1/PageTitleTwo";
import FirstCounter from "./CustomHooks/Example2/FirstCounter";
import SecondCounter from "./CustomHooks/Example2/SecondCounter";
import FirstAPI from "./CustomHooks/Example3/FirstAPI";
import SecondAPI from "./CustomHooks/Example3/SecondAPI";

const App = () => {
  return (
    <div>
      <FirstAPI />
      <br />
      <SecondAPI />
    </div>
  );
};

export default App;
