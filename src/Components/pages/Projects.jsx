import React, { useState } from "react";
import "../pages/styling/Projects.css";
export default function Projects({ theme }) {
  const [view, setView] = useState("old");

  const oldItems = [
    {
      id: 1,
      name: "Slick Clone",
      frameWork: "HTML AND CSS",
      link: "slick-clone.vercel.app",
      date: "May 21, 2025",
      image: "src/assets/images/slick.png",
    },
    {
      id: 2,
      name: "Todo List",
      frameWork: "HTML AND CSS",
      link: "todo-list-reactjs-seven.vercel.app",
      date: "Jun 5, 2025",
    },
    {
      id: 3,
      name: "Console Calculator",
      frameWork: "Java Console",
      link: "https://github.com/lisaemesowum/Console-Calculator-java",
      date: "Aug 27, 2025",
    },
    // {
    //   id:4,
    //   name:"Todo List",
    //   frameWork: "Java Console",
    //   link:"https://github.com/lisaemesowum/Console-Calculator-java",
    //   date: "Jun 5, 2025"
    // },
    // {
    //   id:5,
    //   name:"Todo List",
    //   frameWork: "Java Console",
    //   link:"https://github.com/lisaemesowum/Console-Calculator-java",
    //   date: "Jun 5, 2025"
    // },
  ];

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
            <button
              className={view === "old" ? "active" : ""}
              onClick={() => setView("old")}
            >
              Old
            </button>
            <button
              className={view === "new" ? "active" : ""}
              onClick={() => setView("new")}
            >
              New
            </button>
          </div>
          {/* project list display */}
          <div className="project-list-display">
            {view === "old" ? (
              <div className="project-grid">
                {oldItems.map((item) => (
                  <div key={item.id} className="project-card">
                    {item.image && <img src={item.image} alt={item.name} />}
                    <h3>{item.name}</h3>
                    <p>
                      <strong>Framework:</strong>
                      {item.date}
                    </p>
                    <a
                      href={
                        item.link.startsWith("http")
                          ? item.link
                          : `https://${item.link}`
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      View project
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <div className="project-no-items">
                <p>No new project added yet!</p>
              </div>
            )}
          </div>
          //
        </div>
      </div>
    </>
  );
}
