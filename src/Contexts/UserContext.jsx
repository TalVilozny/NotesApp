import { createContext, useContext, useEffect, useState } from "react";
import UserIcon from "./Components/Icons/user.png";
const DefaultValues = {
  User: {},
  SetUser: () => {},
};
const UserContext = createContext(DefaultValues);

export function UserProvider({ children }) {
  const [User, SetUser] = useState({
    name: "User1",
    avatarUrl: { UserIcon },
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
