import React, { useEffect, useState } from "react";

const apiURL = "https://jsonplaceholder.typicode.com/users";

const UseEffectExample1 = () => {
  const [usersData, setUsersData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState({ status: false, msg: "" });

  const fetchUsersData = async (URL) => {
    setLoading(true);
    setIsError({ status: false, msg: "" });
    try {
      const response = await fetch(URL);
      // console.log("data", response);
      const data = await response.json();
      setUsersData(data);
      // console.log(data);
      setLoading(false);
      setIsError({ status: false, msg: "" });
      if (response.status === 404) {
        throw new Error("data not found");
      }
    } catch (error) {
      console.log(error.message);
      setLoading(false);
      setIsError({
        status: true,
        msg: error.message || "something is went wrong, please try again",
      });
    }
  };

  useEffect(() => {
    fetchUsersData(apiURL);
  }, []);

  if (loading) {
    return (
      <div>
        <h3>Loading...</h3>
      </div>
    );
  }

  if (isError?.status) {
    return (
      <div>
        <h3 style={{ color: "red" }}>{isError?.msg}</h3>
      </div>
    );
  }

  return (
    <div>
      <h1>API Data Fetch Example using useEffect Hook</h1>
      <hr />
      <ul>
        {usersData.map((eachUser) => {
          const { id, name, username, email } = eachUser;
          return (
            <li key={id}>
              <div>{name}</div>
              <div>{username}</div>
              <div>{email}</div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default UseEffectExample1;
