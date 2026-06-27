import React, { useState } from "react";

const ToDoList = () => {
  const [editing, setEditing] = useState({
    id: "",
    isEditing: false,
  });
  const [list, setList] = useState([]);
  const [message, setMessage] = useState({
    text: "",
    id: "",
  });

  const handleChange = (e) => {
    setMessage({
      ...message,
      text: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newToDo = {
      text: message.text,
      id: new Date().getTime().toString(),
    };
    // console.log(newToDo);
    setList([...list, newToDo]);
    setMessage({
      text: "",
      id: "",
    });
  };

  const handleDelete = (commingId) => {
    // console.log(commingId);
    let newToDos = list.filter((eachItem) => {
      return eachItem.id !== commingId;
    });
    setList(newToDos);
    // console.log(newToDos);
  };

  const handleEditing = (id) => {
    console.log(id);
    setEditing({
      ...editing,
      id: id,
      isEditing: true,
    });
    let editableItems = list.find((eachItem) => eachItem.id === id);
    setMessage({
      ...message,
      text: editableItems.text,
      id: editableItems.id,
    });
    console.log(editableItems);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    console.log("Previous Todos", list);
    let newTodos = list.map((eachItem) => {
      if (eachItem.id === editing.id) {
        return {
          text: message.text,
          id: message.id,
        };
      } else {
        return eachItem;
      }
    });
    console.log("New Todos", newTodos);
    setList(newTodos);
    setMessage({
      text: "",
      id: "",
    });
    setEditing({
      id: "",
      isEditing: "",
    });
  };

  return (
    <div>
      <h1>ToDo List Example using useState</h1>
      <form action="">
        <input
          type="text"
          name="message"
          id="message"
          placeholder="enter your text"
          value={message.text}
          onChange={handleChange}
        />
        {editing.isEditing ? (
          <button onClick={handleEdit} type="submit">
            edit
          </button>
        ) : (
          <button onClick={handleSubmit} type="submit">
            Add
          </button>
        )}
      </form>
      <hr />
      {list.length == 0 && <h3>There is no items in the list</h3>}
      <ul>
        {list.map((eachItem) => {
          const { text, id } = eachItem;
          return (
            <li key={id}>
              <span>{text}</span>
              <button onClick={() => handleEditing(id)}>edit</button>
              <button onClick={() => handleDelete(id)}>delete</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ToDoList;
