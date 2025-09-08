import React, { useState, useEffect } from "react";
import "../User/User.css";
import Arrow from "../Icons/arrow.png";
import { UseUser } from "../../Contexts/UserContext.jsx";
import PlusIcon from "../Icons/plus.png";
import { useNavigate } from "react-router";

export default function ChangeUser() {
  const { User, SetUser } = UseUser();
  const [Users, SetUsers] = useState(["User1"]);
  const [NewUsers, SetNewUsers] = useState("");
  const [IsVisible, SetIsVisible] = useState(false);
  const Navigate = useNavigate();

  useEffect(() => {
    const SavedUsers = localStorage.getItem("AvailableUsers");
    if (SavedUsers) {
      try {
        const ParsedUsers = JSON.parse(SavedUsers);
        SetUsers(ParsedUsers);
      } catch (error) {
        console.log("Error parsing Users from localStorage:", error);
      }
    }
  }, []);

  const HandleAddUser = () => {
    if (NewUsers.trim() !== "") {
      const updatedUsers = [...Users, NewUsers.trim()];
      SetUsers(updatedUsers);
      localStorage.setItem("AvailableUsers", JSON.stringify(updatedUsers));
      SetNewUsers("");
    }
  };

  const HandleUserSwitch = (SelectedUser) => {
    SetUser({
      name: SelectedUser,
      AvatarUrl: User.AvatarUrl,
    });
    Navigate("/NotesApp");
  };

  function HandleClick() {
    SetIsVisible(!IsVisible);
  }

  return (
    <>
      <div className="Hidden">
        <button onClick={HandleClick} className="AddUserButton">
          <img className="PlusIcon" src={PlusIcon}></img>Add User
        </button>
      </div>
      {IsVisible && (
        <div className="AddUserContainer">
          <h2>Add User</h2>
          <div className="AddUserSecondary">
            <input
              className="UserInputSecondary"
              type="text"
              placeholder="User Name here"
              value={NewUsers}
              onChange={(e) => SetNewUsers(e.target.value)}
            />
            <button
              className="UserAddSecondary"
              type="button"
              onClick={HandleAddUser}
            >
              Add
            </button>
          </div>
        </div>
      )}
      <div className="ChangeUserContainer">
        <h1 className="UserSwitch">Switch User</h1>
        {Users.map((user, index) => (
          <button
            key={index}
            type="button"
            onClick={() => HandleUserSwitch(user)}
          >
            {user} <img src={Arrow} alt="arrow" />
          </button>
        ))}
        <h3>or</h3>
        <h2>Add User</h2>
        <div className="AddUser">
          <input
            className="UserInput"
            type="text"
            placeholder="User Name here"
            value={NewUsers}
            onChange={(e) => SetNewUsers(e.target.value)}
          />
          <button className="UserAdd" type="button" onClick={HandleAddUser}>
            Add
          </button>
        </div>
      </div>
    </>
  );
}
