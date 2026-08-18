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
      image: "src/assets/images/TodoList.png",
    },
    {
      id: 3,
      name: "Console Calculator",
      frameWork: "Java Console",
      link: "https://github.com/lisaemesowum/Console-Calculator-java",
      date: "Aug 27, 2025",
      image: "src/assets/images/consolecalculator.png",
    },
    {
      id: 4,
      name: "Task Management System SpringBoot",
      frameWork: "Java SpringBoot",
      link: "https://github.com/lisaemesowum/TASK_MANAGEMENT_SYSTEM_SPRINGBOOT/blob/master/src/main/java/com/TaskManagement/TASK_MANAGEMENT_SYSTEM_SPRINGBOOT/User/model/User.java",
      date: "Nov 15, 2025",
      image: "src/assets/images/springboot.png",
    },
    {
      id: 5,
      name: "Properties Management System",
      frameWork: "Reactjs and Java(Backend not yet deployed) ",
      link: "properties-management-system-l2d9.vercel.app/",
      date: "Nov 21, 2025",
      image: "src/assets/images/villa.png",
    },
    {
      id: 6,
      name: "JobHive - Aptech first semester Project",
      frameWork: "Reactjs",
      link: "job-hive-project.vercel.app",
      date: "Dec 15, 2025",
      image: "src/assets/images/jobhive.png",
    },
  ];
  // ------------------- new -   -----------------
  const NewItem = [
    {
      id: 1,
      name: "NaijaMeds",
      frameWork: "Flutter - (APK Ready)",
      link: "https://github.com/lisaemesowum/naijameds",
      date: "June 18, 2026",
      image: "src/assets/images/naijamed.jpeg",
    },
    {
      id: 2,
      name: "instagram Clone",
      frameWork: "Flutter",
      link: "https://github.com/lisaemesowum/instragram_app",
      date: "Mar 27, 2026",
      image: "src/assets/images/flutter.png",
    },
    {
      id: 3,
      name: "Event Booking Api",
      frameWork: "Django",
      link: "https://github.com/lisaemesowum/Event-Booking-Api",
      date: "Aug 10, 2026",
      image: "src/assets/images/django.png",
    },
  ];
  const projects = view === "old" ? oldItems : NewItem;

  return (
    <div className={`projects-container ${theme}`}>
      <div className="projects-content">
        <h1>MY PROJECTS</h1>
        <p className={`projects-subtitle ${theme}`}>
          These are my Projects in Aptech. I built them using HTML, CSS,
          JavaScript, Reactjs, Java and More.
        </p>

        {/* Filter View Buttons */}
        <div className={`project-old-new ${theme}`}>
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

        {/* Project Grid Layout Wrap */}
        <div className="project-list-display">
          <div className="project-grid">
            {projects.map((item) => (
              <div key={item.id} className={`project-card ${theme}`}>
                {item.image && (
                  <div className={`project-image-wrapper ${theme}`}>
                    <img src={item.image} alt={item.name} />
                  </div>
                )}
                <div className={`project-info ${theme}`}>
                  <h3>{item.name}</h3>
                  <p>
                    <strong>Framework:</strong> {item.frameWork}
                  </p>
                  <p>
                    <strong>Date:</strong> {item.date}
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
                  {/* BACKEND - ONLY FOR NEW PROJECTS */}
                  {view === "new" && item.Backend && (
                    <a
                      href={item.backend}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Backend
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
