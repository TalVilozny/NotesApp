import React from "react";
import Arrow from "../Icons/arrow.png";
import "../Home/Home.css";

export default function Home() {
  return (
    <>
      <div className="IntroContainer">
        <h1 className="Introduction">
          Click "Add Note" to create your first note!
        </h1>
      </div>

      {/* <div className="OpenedNotesMobile">
        <div className="CreatedNoteMobile">
          Note 1<img src={Arrow}></img>
        </div>
        <div className="CreatedNoteMobile">
          Note 2<img src={Arrow}></img>
        </div>
        <div className="CreatedNoteMobile">
          Note 3<img src={Arrow}></img>
        </div>
      </div> */}
    </>
  );
}
