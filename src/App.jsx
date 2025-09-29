import { useState, useEffect } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router";
import { UseUser } from "./Contexts/UserContext.jsx";
import AddNote from "./Components/AddNote/AddNote";
import Error from "./Components/Error/Error";
import "./Components/Home/Home.css";
import PlusIcon from "./Components/Icons/plus.png";
import NotesApp from "./Components/Home/NotesApp";
import Arrow from "./Components/Icons/arrow.png";
import Return from "./Components/Icons/return.png";
import User from "./Components/User/User";
import ChangeUser from "./Components/User/ChangeUser";

function App() {
  const { User: CurrentUser } = UseUser();
  const [IsNote, SetIsNote] = useState([]);
  const [SelectedNoteID, SetSelectedNoteID] = useState(null);
  const [RefreshSidebar, SetRefreshSidebar] = useState(0);
  const [GroupedNotes, SetGroupedNotes] = useState({
    HighPriority: [],
    MediumPriority: [],
    LowPriority: [],
    NoPriority: [],
  });
  const [SidebarHeight, SetSidebarHeight] = useState("100%");
  const [MainHeight, SetMainHeight] = useState("100%");

  const Location = useLocation();
  const NotesAppPath = Location.pathname === "/NotesApp";

  const UserNotesKey = () => `Notes_${CurrentUser.name || "User1"}`;

  useEffect(() => {
    const HandleResize = () => {
      const Mobile = window.matchMedia("(max-width: 350px)").matches;
      if (NotesAppPath) {
        if (Mobile) {
          SetSidebarHeight("100%");
          SetMainHeight("0");
        } else {
          SetSidebarHeight("100%");
          SetMainHeight("100%");
        }
      } else {
        if (Mobile) {
          SetSidebarHeight("13%");
          SetMainHeight("87%");
        } else {
          SetSidebarHeight("100%");
          SetMainHeight("100%");
        }
      }
    };

    HandleResize();
    window.addEventListener("Resize", HandleResize);

    return () => {
      window.removeEventListener("Resize", HandleResize);
    };
  }, [NotesAppPath]);

  useEffect(() => {
    let SavedNotes = [];
    const userNotesKey = UserNotesKey();
    try {
      const notesData = localStorage.getItem(userNotesKey);

      if (notesData && notesData !== "undefined") {
        SavedNotes = JSON.parse(notesData);
      } else {
        localStorage.setItem(userNotesKey, JSON.stringify([]));
      }
    } catch (error) {
      console.error("Error parsing Notes from localStorage:", error);
      localStorage.setItem(userNotesKey, JSON.stringify([]));
    }

    const GroupedByPriority = {
      HighPriority: [],
      MediumPriority: [],
      LowPriority: [],
      NoPriority: [],
    };

    SavedNotes.forEach((note) => {
      if (note.Priority === "HighPriority") {
        GroupedByPriority.HighPriority.push(note);
      } else if (note.Priority === "MediumPriority") {
        GroupedByPriority.MediumPriority.push(note);
      } else if (note.Priority === "LowPriority") {
        GroupedByPriority.LowPriority.push(note);
      } else {
        GroupedByPriority.NoPriority.push(note);
      }
    });

    SetGroupedNotes(GroupedByPriority);

    const NoteTitle = SavedNotes.map((Note) => ({
      ID: Note.ID,
      Title: Note.Title,
      Priority: Note.Priority,
    }));
    SetIsNote(NoteTitle);
  }, [RefreshSidebar, CurrentUser.name]);

  const HandleAddNote = () => {
    let SavedNotes = [];
    const userNotesKey = UserNotesKey();
    try {
      const notesData = localStorage.getItem(userNotesKey);
      if (notesData && notesData !== "undefined") {
        SavedNotes = JSON.parse(notesData);
      }
    } catch (error) {
      console.error("Error parsing Notes from localStorage:", error);
    }

    const CreateID = (SavedNotes.length + 1).toString();
    const NewNoteTitle = `Note ${SavedNotes.length + 1}`;
    const NewNote = {
      ID: CreateID,
      Title: NewNoteTitle,
      Note: "",
      Priority: "",
    };

    const UpdatedNotes = [...SavedNotes, NewNote];
    localStorage.setItem(userNotesKey, JSON.stringify(UpdatedNotes));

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

  const RenderNotesByPriority = (Notes, Priority) => {
    return Notes.map((Note) => (
      <NavLink
        key={Note.ID}
        to={`AddNote/${Note.ID}`}
        onClick={() => HandleSelectedNote(Note.ID)}
        className={SelectedNoteID === Note.ID ? "ActiveNote" : ""}
      >
        <div className={`CreatedNote ${Priority}`}>
          {Note.Title}
          <img src={Arrow} alt="Dropdown Arrow" />
        </div>
      </NavLink>
    ));
  };

  return (
    <div className="PageWrapper">
      <div className="Page">
        <div className="Sidebar" style={{ height: SidebarHeight }}>
          <h2 className="Logo">
            <NavLink
              to="/AddNote/User"
              className={"NotesApp"}
              element={<NotesApp />}
            >
              <button className="ReturnButton">
                <img className="Return ReturnHidden" src={Return} />
              </button>
            </NavLink>
            {window.matchMedia("(max-width: 350px)").matches
              ? CurrentUser.name
              : "My Notes App"}
          </h2>
          <div className="Line LineHidden"></div>
          <NavLink to={`AddNote`}>
            <button className="AddNote" onClick={HandleAddNote}>
              <img src={PlusIcon} />
              Add Note
            </button>
          </NavLink>
          <div className="OpenedNotes">
            <div className="PriorityTypes">
              {GroupedNotes.HighPriority.length > 0 && (
                <div className="PriorityGroup">
                  <h2 className="PriorityHeader HighPriorityHeader">
                    High Priority
                  </h2>
                  <div className="PriorityNotes">
                    {RenderNotesByPriority(
                      GroupedNotes.HighPriority,
                      "HighPriority"
                    )}
                  </div>
                </div>
              )}

              {GroupedNotes.MediumPriority.length > 0 && (
                <div className="PriorityGroup">
                  <h2 className="PriorityHeader MediumPriorityHeader">
                    Medium Priority
                  </h2>
                  <div className="PriorityNotes">
                    {RenderNotesByPriority(
                      GroupedNotes.MediumPriority,
                      "MediumPriority"
                    )}
                  </div>
                </div>
              )}

              {GroupedNotes.LowPriority.length > 0 && (
                <div className="PriorityGroup">
                  <h2 className="PriorityHeader LowPriorityHeader">
                    Low Priority
                  </h2>
                  <div className="PriorityNotes">
                    {RenderNotesByPriority(
                      GroupedNotes.LowPriority,
                      "LowPriority"
                    )}
                  </div>
                </div>
              )}

              {GroupedNotes.NoPriority.length > 0 && (
                <div className="PriorityGroup">
                  <h2 className="PriorityHeader NoPriorityHeader">
                    No Priority
                  </h2>
                  <div className="PriorityNotes">
                    {RenderNotesByPriority(GroupedNotes.NoPriority, "")}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="Main" style={{ height: MainHeight }}>
          <User />
          <Routes>
            <Route path="/AddNote/User" element={<ChangeUser />} />
            <Route
              index={true}
              element={<NotesApp UpdateSidebar={UpdateSidebar} />}
            />
            <Route
              path="NotesApp"
              element={<NotesApp UpdateSidebar={UpdateSidebar} />}
            />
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
  );
}
export default App;
