import React, { useState } from "react";
import { useReducer, useEffect } from "react";

const reducer = (state, action) => {
  if (action.type === "UPDATE_USERS_DATA") {
    return {
      ...state,
      usersData: action.payload,
    };
  }
  if (action.type === "LOADING") {
    return {
      ...state,
      isLoading: action.payload,
    };
  }
  if (action.type === "DELETE_USER") {
    const newUsers = state.usersData.filter(
      (eachUser) => eachUser.id !== action.payload,
    );
    return {
      ...state,
      usersData: newUsers,
    };
  }
  if (action.type === "ONCLICK_EDIT") {
    return {
      ...state,
      isEditing: action.payload,
    };
  }
  if (action.type === "UPDATE_USER") {
    const newUsers = state.usersData.map((eachUser) => {
      if (eachUser.id === action.payload.id) {
        return {
          id: action.payload.id,
          name: action.payload.name,
          email: action.payload.email,
        };
      } else {
        return eachUser;
      }
    });
    return {
      ...state,
      usersData: newUsers,
    };
  }
  return state;
};

const UseReducerExample2 = () => {
  const fetchUsersData = async (URL) => {
    dispatch({ type: "LOADING", payload: true });
    dispatch({ type: "ERROR", payload: { status: false, msg: "" } });
    try {
      const response = await fetch(URL);
      // console.log(response);
      const data = await response.json();
      // console.log(data);
      dispatch({ type: "UPDATE_USERS_DATA", payload: data });
      dispatch({ type: "LOADING", payload: false });
      dispatch({ type: "ERROR", payload: { status: false, msg: "" } });
    } catch (error) {
      dispatch({ type: "LOADING", payload: false });
      console.log(error);
      dispatch({ type: "ERROR", payload: { status: true, msg: error.msg } });
    }
  };

  useEffect(() => {
    fetchUsersData("https://jsonplaceholder.typicode.com/users");
  }, []);

  const initialState = {
    usersData: [],
    isLoading: false,
    isError: { status: false, msg: "" },
    isEditing: { status: false, id: "", name: "", email: "" },
  };
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleDelete = (id) => {
    dispatch({ type: "DELETE_USER", payload: id });
  };

  if (state.isLoading) {
    return (
      <div>
        <h3>Loading...</h3>
      </div>
    );
  }

  const updateData = (id, name, email) => {
    dispatch({
      type: "UPDATE_USER",
      payload: { id, name, email },
    });
  };

  return (
    <div>
      <h1>Users Information</h1>
      <hr />
      {state.isEditing?.status && (
        <EditFormContainer
          id={state.isEditing.id}
          commingTitle={state.isEditing.name}
          commingEmail={state.isEditing.email}
          updateDate={updateData}
        />
      )}
      {state.usersData.map((eachUser) => {
        const {
          id,
          name,
          username,
          email,
          address: { street, city, zipcode },
        } = eachUser;
        return (
          <div key={id}>
            <h3>name: {name}</h3>
            <p>username: @{username}</p>
            <p>email: {email}</p>
            <p>Address</p>
            <p>street: {street}</p>
            <p>city: {city}</p>
            <p>zipcode: {zipcode}</p>
            <button onClick={() => handleDelete(id)}>DELETE</button>
            <button
              onClick={() =>
                dispatch({
                  type: "ONCLICK_EDIT",
                  payload: { status: true, id: id, name: name, email },
                })
              }
            >
              EDIT
            </button>
          </div>
        );
      })}
    </div>
  );
};

const EditFormContainer = ({ id, commingTitle, commingEmail, updateData }) => {
  const [title, setTitle] = useState(commingTitle || "");
  const [email, setEmail] = useState(commingEmail || "");
  return (
    <div>
      <form action="">
        <input
          type="text"
          name="title"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          name="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={() => updateData(id, title, email)}>
          Update Data
        </button>
      </form>
    </div>
  );
};

export default UseReducerExample2;
