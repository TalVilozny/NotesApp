import { useState } from "react";
import { useEffect, useReducer } from "react";
import { BrowserRouter, NavLink, Route, Routes } from "react-router";
import AddNote from "./Components/AddNote/AddNote";
import Error from "./Components/Error/Error";
import "./Components/Home/Home.css";
import PlusIcon from "./Components/Icons/plus.png";
import NotesApp from "./Components/Home/NotesApp";
import UserIcon from "./Components/Icons/user.png";
import Arrow from "./Components/Icons/arrow.png";
import Dropdown from "./Components/Icons/dropdown.png";
import Return from "./Components/Icons/return.png";
import MobileNotes from "./Components/ConditionalRendering/MobileNotes";

function App() {
  const [IsNote, SetIsNote] = useState([]);
  const [SelectedNoteID, SetSelectedNoteID] = useState(null);
  const [RefreshSidebar, SetRefreshSidebar] = useState(0);

  useEffect(() => {
    const SavedNotes = JSON.parse(localStorage.getItem("Notes")) || [];
    const NoteTitle = SavedNotes.map((Note) => ({
      ID: Note.ID,
      Title: Note.Title,
    }));
    SetIsNote(NoteTitle);
  }, [RefreshSidebar]);

  const HandleAddNote = () => {
    const SavedNotes = JSON.parse(localStorage.getItem("Notes")) || [];

    const CreateID = (SavedNotes.length + 1).toString();

    const NewNoteTitle = `Note ${SavedNotes.length + 1}`;

    const NewNote = { ID: CreateID, Title: NewNoteTitle, Note: "" };

    const UpdatedNotes = [...SavedNotes, NewNote];
    localStorage.setItem("Notes", JSON.stringify(UpdatedNotes));

    SetIsNote([...IsNote, { ID: CreateID, Title: NewNoteTitle }]);
    SetSelectedNoteID(CreateID);
    SetRefreshSidebar((prev) => prev + 1);
  };

  const HandleSelectedNote = (NoteID) => {
    SetSelectedNoteID(NoteID);
  };

  const UpdateSidebar = () => {
    SetRefreshSidebar((prev) => prev + 1);
  };

  return (
    <BrowserRouter>
      <div className="PageWrapper">
        <div className="Page">
          <div className="Sidebar">
            <h2 className="Logo">
              <NavLink to="NotesApp" element={<NotesApp />}>
                <button className="ReturnButton">
                  <img className="Return ReturnHidden" src={Return} />
                </button>
              </NavLink>
              My Notes App
            </h2>
            <div className="Line LineHidden"></div>
            <NavLink to={`AddNote`}>
              <button className="AddNote" onClick={HandleAddNote}>
                <img src={PlusIcon} />
                Add Note
              </button>
            </NavLink>
            <div className="OpenedNotes">
              {IsNote.map((Note) => (
                <NavLink
                  key={Note.ID}
                  to={`AddNote/${Note.ID}`}
                  onClick={() => HandleSelectedNote(Note.ID)}
                  className={SelectedNoteID === Note.ID ? "active-Note" : ""}
                >
                  <div className="CreatedNote">
                    {Note.Title}
                    <img src={Arrow} alt="Dropdown Arrow" />
                  </div>
                </NavLink>
              ))}
            </div>
          </div>
          <div className="Main">
            <Routes>
              <Route index={true} element={<NotesApp />} />
              <Route path="NotesApp" element={<NotesApp />} />
              <Route
                path="AddNote"
                element={
                  <AddNote
                    SelectedNoteID={SelectedNoteID}
                    UpdateSidebar={UpdateSidebar}
                  />
                }
              />
              <Route
                path="AddNote/:ID"
                element={
                  <AddNote
                    SelectedNoteID={SelectedNoteID}
                    UpdateSidebar={UpdateSidebar}
                  />
                }
              />
              <Route path="*" element={<Error />}></Route>
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
export default App;
