import { useState, useEffect } from "react";
import useFetch from "./useFetch";

const URL = "https://jsonplaceholder.typicode.com/posts";

const SecondAPI = () => {
  const [postsData, loading, isError] = useFetch(URL);

  if (isError) {
    return <h3>Something was happend</h3>;
  }

  if (loading) {
    return <h3>Loading.....</h3>;
  }

  return (
    <div>
      <h1>SecondAPI</h1>
      <h2>Posts</h2>
      <ul>
        {postsData.map((eachPost) => {
          const { id, title } = eachPost;
          return (
            <li key={id}>
              <h3>title : {title}</h3>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SecondAPI;
