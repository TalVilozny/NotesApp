import { useEffect, useState } from "react";
import { useParams } from "react-router";
import "./AddNote.css";
import "../../App";
import "../Home/Home.css";

export default function AddNote({ SelectedNoteID, UpdateSidebar }) {
  const [Notes, SetNotes] = useState([]);
  const [CurrentNote, SetCurrentNote] = useState({
    ID: "",
    Title: "",
    Note: "",
    Priority: "",
  });
  const [Saved, ToggleSave] = useState(false);
  const { ID } = useParams();

  useEffect(() => {
    let SavedNotes = [];
    try {
      const notesData = localStorage.getItem("Notes");
      if (notesData && notesData !== "undefined") {
        SavedNotes = JSON.parse(notesData);
      }
    } catch (error) {
      console.error("Error parsing notes from localStorage:", error);
      localStorage.setItem("Notes", JSON.stringify([]));
    }

    SetNotes(SavedNotes);

    if (SelectedNoteID) {
      const SelectedNote = SavedNotes.find(
        (Note) => Note.ID === SelectedNoteID
      );
      if (SelectedNote) {
        SetCurrentNote(SelectedNote);
        return;
      }
    }

    if (ID && ID !== "undefined") {
      const NoteParam = SavedNotes.find(
        (Note) => Note.ID === ID || Note.ID === parseInt(ID)
      );

      if (NoteParam) {
        SetCurrentNote(NoteParam);
      } else if (ID !== "undefined") {
        const newNote = {
          ID: ID,
          Title: `Note ${SavedNotes.length + 1}`,
          Note: "",
          Priority: "",
        };
        SetCurrentNote(newNote);
      }
    }
  }, [SelectedNoteID, ID]);

  const onBlur = () => {
    if (!CurrentNote.ID) {
      const SavedNotes = Notes || [];
      const newId = (SavedNotes.length + 1).toString();
      const newNote = {
        ...CurrentNote,
        ID: newId,
        Title: CurrentNote.Title || `Note ${newId}`,
      };

      const UpdatedNotes = [...SavedNotes, newNote];
      SetNotes(UpdatedNotes);
      SetCurrentNote(newNote);

      localStorage.setItem("Notes", JSON.stringify(UpdatedNotes));

      if (UpdateSidebar) {
        UpdateSidebar();
      }

      ToggleSave(true);
      setTimeout(() => ToggleSave(false), 1000);
      return;
    }

    const NoteExists = Notes.some((Note) => Note.ID === CurrentNote.ID);
    let UpdatedNotes;

    if (NoteExists) {
      UpdatedNotes = Notes.map((Note) =>
        Note.ID === CurrentNote.ID ? CurrentNote : Note
      );
    } else {
      UpdatedNotes = [...Notes, CurrentNote];
    }

    SetNotes(UpdatedNotes);

    localStorage.setItem("Notes", JSON.stringify(UpdatedNotes));

    if (UpdateSidebar) {
      UpdateSidebar();
    }

    ToggleSave(true);
    setTimeout(() => ToggleSave(false), 1000);
  };

  const HandlePriorityChange = (e) => {
    SetCurrentNote({ ...CurrentNote, Priority: e.target.value });
    setTimeout(() => onBlur(), 0);
  };

  return (
    <>
      <div className="Rectangle">
        {Saved && <h4 className="Saved">Saved!</h4>}
        <h5>Title</h5>
        <input
          value={CurrentNote.Title || ""}
          onChange={(e) =>
            SetCurrentNote({ ...CurrentNote, Title: e.target.value })
          }
          onBlur={onBlur}
          className="Title"
          type="text"
          placeholder="Your title here"
        ></input>
        <h5>Priority</h5>
        <div className="PriorityContainer">
          <select
            value={CurrentNote.Priority || ""}
            onChange={HandlePriorityChange}
            id="PriorityOptions"
            className="Priority"
          >
            <option className="PriorityDisabled" value="" disabled hidden>
              Priority
            </option>
            <option value="HighPriority">High Priority</option>
            <option value="MediumPriority">Medium Priority</option>
            <option value="LowPriority">Low Priority</option>
          </select>
        </div>
        <h5>Note</h5>
        <textarea
          value={CurrentNote.Note || ""}
          onChange={(e) =>
            SetCurrentNote({ ...CurrentNote, Note: e.target.value })
          }
          onBlur={onBlur}
          className="Note"
          type="text"
          placeholder="Your content here"
        ></textarea>
      </div>
    </>
  );
}
