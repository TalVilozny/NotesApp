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
  });
  const [Saved, ToggleSave] = useState(false);
  const { ID } = useParams();

  useEffect(() => {
    const SavedNotes = JSON.parse(localStorage.getItem("Notes")) || [];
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

    if (ID && ID) {
      const NoteParam = SavedNotes.find(
        (Note) => Note.ID === ID || Note.ID === parseInt(ID)
      );

      if (NoteParam) {
        SetCurrentNote(NoteParam);
      }
    }
  }, [SelectedNoteID, ID]);

  const onBlur = () => {
    let UpdatedNotes;
    if (!CurrentNote.ID) {
    } else {
      const NoteExists = Notes.some((Note) => Note.ID === CurrentNote.ID);

      if (NoteExists) {
        UpdatedNotes = Notes.map((Note) =>
          Note.ID === CurrentNote.ID ? CurrentNote : Note
        );
      } else {
        UpdatedNotes = [...Notes, CurrentNote];
      }
    }

    SetNotes(UpdatedNotes);
    localStorage.setItem("Notes", JSON.stringify(UpdatedNotes));

    if (UpdateSidebar) {
      UpdateSidebar();
    }

    ToggleSave(true);
    setTimeout(() => ToggleSave(false), 1000);
  };

  return (
    <>
      <div className="Rectangle">
        {Saved && <h4 className="Saved">Saved!</h4>}
        <h5>Title</h5>
        <input
          value={CurrentNote.Title}
          onChange={(e) =>
            SetCurrentNote({ ...CurrentNote, Title: e.target.value })
          }
          onBlur={onBlur}
          className="Title"
          type="text"
          placeholder="Your title here"
        ></input>
        <h5>Note</h5>
        <textarea
          value={CurrentNote.Note}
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
