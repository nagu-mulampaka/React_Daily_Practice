import React, { useState } from "react";

const UseStateClass2 = () => {
  //   const initialObject = {
  //     name: "Mulampaka Nagu",
  //     course: "Java Full Stack Development",
  //   };

  //   function initialData() {
  //     return {
  //       name: "Mulampaka Nagu",
  //       course: "Java Full Stack Development",
  //     };
  //   }

  const initialArray = [
    {
      id: "12345",
      firstname: "Mulampaka",
      lastname: "Nagu",
    },
    {
      id: "67890",
      firstname: "Sella",
      lastname: "Hemanth Kumar",
    },
  ];

  const [data, setData] = useState(initialArray);
  // const [data, setData] = useState(initialData);
  // const [name, setName] = useState('Mulampaka Nagu');
  // const [course, setCourse] = useState('Java Full Stack Development');

  const changeName = () => {
    setData({
      ...data,
      name: "Nagu Mulampaka",
    });
  };

  const changeCourse = () => {
    setData({
      ...data,
      course: "ReactJS",
    });
  };

  const handleDelete = (commingId) => {
    // console.log(commingId);
    const filterDate = data.filter((eachItem) => {
      return eachItem.id !== commingId;
    });
    setData(filterDate);
    console.log(filterDate);
  };

  return (
    <div>
      <ul>
        {data.map((eachObj, index) => {
          const { firstname, lastname, id } = eachObj;
          return (
            <li key={index}>
              <div>
                <strong>Firstname:</strong> {firstname}
              </div>
              <div>lastname: {lastname}</div>
              <button onClick={() => handleDelete(id)}>Delete Me</button>
            </li>
          );
        })}
      </ul>
    </div>

    // <div>
    //   <h1>My Name is {data.name}</h1>
    //   <button onClick={changeName}>Change Name</button>
    //   <h1>I am Currently Learning {data.course}</h1>
    //   <button onClick={changeCourse}>Change Course</button>
    // </div>
  );
};

export default UseStateClass2;
