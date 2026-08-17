import React, { useState } from "react";
import "../pages/styling/Projects.css";
export default function Projects({ theme }) {
  const Tasks = [
    {
      id: 1,
    },
  ];
  const [isOld, setIsOlde] = useState("old");
  const [isNew, setIsNew] = useState("new");
  const old = [
    {
      id:1,
      name:"Slick Clone",
      frameWork:"HTML AND CSS",
      link:"slick-clone.vercel.app",
      date:"May 21,2025"
    }
  ]

  return (
    <>
      <div className="projects-container">
        <div className="projects-content">
          <h1>MY PROJECTS</h1>
          <p>
            These are my Projects in Aptech. I built them using HTML, CSS,
            JavaScript, Reactjs, Java and More.
          </p>
          {/* old , new */}
          <div className="project-old-new">
            <button>Old</button>
            <button>New</button>
          </div>
        </div>
      </div>
    </>
  );
}
