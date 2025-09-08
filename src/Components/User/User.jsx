import React from "react";
import UserIcon from "../Icons/user.png";
import "../User/User.css";
import { NavLink } from "react-router";
import ChangeUser from "./ChangeUser.jsx";
import { UseUser } from "../../Contexts/UserContext.jsx";

export default function User() {
  const { User } = UseUser();

  return (
    <div className="UserContainer">
      <NavLink
        to="/AddNote/User"
        element={<ChangeUser />}
      >
        <button type="button" className="SwitchUser">
          Switch
        </button>
      </NavLink>
      <img src={UserIcon} alt="User Icon" className="UserIcon" />
      <h3>{User.name}</h3>
    </div>
  );
}
