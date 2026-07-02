import React, { useEffect, useState } from "react";
import "./APIDataFetch.css";

const apiURL = "https://jsonplaceholder.typicode.com/users";

const APIDataFetch = () => {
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
      <div className="loading">
        <h3>Loading...</h3>
      </div>
    );
  }

  if (isError?.status) {
    return (
      <div className="error">
        <h3>{isError.msg}</h3>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Fetch Data from an API using useEffect Hook</h1>
      <hr />

      <ul className="user-list">
        {usersData.map((eachUser) => {
          const {
            id,
            name,
            username,
            email,
            address: { street, city, zipcode },
          } = eachUser;

          return (
            <li key={id} className="user-card">
              <div className="user-name">Name: {name}</div>
              <div className="user-username">Username: @{username}</div>
              <div className="user-email">Email: {email}</div>
              <div className="address">Address</div>
              <div className="user-details">Street: {street}</div>
              <div className="user-details">City: {city}</div>
              <div className="user-details">Zipcode: {zipcode}</div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default APIDataFetch;
