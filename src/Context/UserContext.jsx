import React from "react";

const userDetails = [
  {
    username: "Mulampka Nagu",
    email: "nagumulampaka@gmail.com",
    city: "Visakhaptnam",
    course: "Java Full Stack",
  },
  {
    username: "Vinay Kumar",
    email: "vinay.kumar@gmail.com",
    city: "Hyderabad",
    course: "Python Full Stack",
  },
  {
    username: "Hemanth Kumar",
    email: "hemanth@gmail.com",
    city: "Chennai",
    course: "Java Full Stack",
  },
  {
    username: "Varun Reddy",
    email: "varun.reddy@gmail.com",
    city: "Pune",
    course: "Python Full Stack",
  },
];

export const UserContext = React.createContext();

export const UserContextProvider = ({ children }) => {
  return (
    <UserContext.Provider value={userDetails}>{children}</UserContext.Provider>
  );
};
