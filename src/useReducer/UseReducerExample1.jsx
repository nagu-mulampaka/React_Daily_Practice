/**
 * useReducer is a hook that is used for state management
 * It is alternative to useState Hook
 * Internally useReducer hook using useastate hook only
 * when to use useReducer and useState Hook
 */

import React, { useState } from "react";
import { useReducer } from "react";
// import "./UseReducer.css";

const reducer = (state, action) => {
  // console.log(state);
  // console.log(action);
  if (action.type === "DELETE_PERSON") {
    const newPersons = state.data.filter((eachPerson) => {
      return eachPerson.id !== action.payload;
    });
    //console.log(newPersons);
    return {
      ...state,
      data: newPersons,
      length: state.length - 1,
    };
  }
  return state;
  // throw new Error("Funtion Not Available");
};

const UseReducerExample1 = () => {
  const initialState = {
    data: [
      {
        id: "123456",
        username: "Mulampaka Nagu",
        email: "nagumulampaka@gmail.com",
        address: "Visakhapatnam",
        course: "Java Full Stack",
      },
      {
        id: "678901",
        username: "Hemanth Kumar",
        email: "hemanth@gmail.com",
        address: "Visakhapatnam",
        course: "Python Full Stack",
      },
    ],
    length: 2,
  };

  // console.log(useReducer(reducer, initialState));
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleDelete = (comingId) => {
    // console.log(comingId);
    dispatch({
      type: "DELETE_PERSON",
      payload: comingId,
    });
  };

  const handleEdit = (commingId) => {
    dispatch({
      type: "UPDATE_PERSON",
      payload: commingId,
    });
  };

  return (
    <div className="main-container">
      <div className="heading">
        <h1 className="heading">State Managemant Using UseReducer Hook</h1>
        <hr />
        <h3>Current Users Length: {state.length}</h3>
      </div>
      {state.data.map((eachObject) => {
        const { id, username, email, address, course } = eachObject;
        return (
          <div key={id} className="container">
            <h2 className="user-name">username: @{username}</h2>
            <h2 className="user-details">email: {email}</h2>
            <h2 className="user-details">address: {address}</h2>
            <h2 className="user-details">course: {course}</h2>
            <div className="button-container">
              <div className="delete-button-container">
                <button
                  className="delete-button"
                  onClick={() => handleDelete(id)}
                >
                  DELETE
                </button>
              </div>
              <div className="edit-button-container">
                <button className="edit-button" onClick={() => handleEdit(id)}>
                  EDIT
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default UseReducerExample1;
