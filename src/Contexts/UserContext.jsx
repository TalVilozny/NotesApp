import { createContext, useContext, useState } from "react";

const DefaultValues = {
  User: {},
  SetUser: () => {},
};
const UserContext = createContext(DefaultValues);

export function UserProvider({ children }) {
  const [User, SetUser] = useState({
    name: "User1",
    AvatarUrl: "",
  });

  return (
    <UserContext.Provider value={{ User, SetUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function UseUser() {
  return useContext(UserContext);
}
