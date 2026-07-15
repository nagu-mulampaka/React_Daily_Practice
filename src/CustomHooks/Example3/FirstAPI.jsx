import useFetch from "./useFetch";

const URL = "https://jsonplaceholder.typicode.com/users";

const FirstAPI = () => {
  const [usersData, loading, isError] = useFetch(URL);

  if (isError) {
    return <h3>Something was happend</h3>;
  }

  if (loading) {
    return <h3>Loading.....</h3>;
  }

  return (
    <div>
      <h1>FirstAPI</h1>
      <h2>Users</h2>
      <ul>
        {usersData.map((eachUser) => {
          const { id, name, username, email } = eachUser;
          return (
            <li key={id}>
              <h3>name : {name}</h3>
              <h3>username : @{username}</h3>
              <h3>email : {email}</h3>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FirstAPI;
