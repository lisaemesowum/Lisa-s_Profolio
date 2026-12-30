import React, { useState } from "react";
import "../pages/styling/Projects.css";
import Slick from "../../assets/images/slick.png";
import Todo from "../../assets/images/TodoList.png";
import Console from "../../assets/images/consolecalculator.png";
import springboot from "../../assets/images/springboot.png";
import villa from "../../assets/images/villa.png";
import jobhive from "../../assets/images/jobhive.png";
import naijamed from "../../assets/images/naijamed.jpeg";
import flutter from "../../assets/images/flutter.png";
import django from "../../assets/images/django.png";
import phoneStore from "../../assets/images/phoneStore.png";
import grid from "../../assets/images/grid.png";
import PremiumReserve from "../../assets/images/PremiumReserve.png";
export default function Projects({ theme }) {
  const [view, setView] = useState("old");

  const oldItems = [
    {
      id: 1,
      name: "Flex practise",
      frameWork: "HTML AND CSS",
      link: "https://practise-js-ql13.vercel.app/",
      date: "May 21, 2025",
      image: grid,
    },
    {
      id: 2,
      name: "Todo List",
      frameWork: "HTML AND CSS",
      link: "todo-list-reactjs-seven.vercel.app",
      date: "Jun 5, 2025",
      image: Todo,
    },
    {
      id: 3,
      name: "Console Calculator",
      frameWork: "Java Console",
      link: "https://github.com/lisaemesowum/Console-Calculator-java",
      date: "Aug 27, 2025",
      image: Console,
    },
    {
      id: 4,
      name: "Task Management System SpringBoot",
      frameWork: "Java SpringBoot",
      link: "https://github.com/lisaemesowum/TASK_MANAGEMENT_SYSTEM_SPRINGBOOT/blob/master/src/main/java/com/TaskManagement/TASK_MANAGEMENT_SYSTEM_SPRINGBOOT/User/model/User.java",
      date: "Nov 15, 2025",
      image: springboot,
    },
    {
      id: 5,
      name: "Properties Management System",
      frameWork: "Reactjs and Java(Backend not yet deployed) ",
      link: "properties-management-system-l2d9.vercel.app/",
      date: "Nov 21, 2025",
      image: villa,
    },
    {
      id: 6,
      name: "JobHive - Aptech first semester Project",
      frameWork: "Reactjs",
      link: "job-hive-project.vercel.app",
      date: "Dec 15, 2025",
      image: jobhive,
    },
    {
      id: 7,
      name: "PremiumReserve",
      framework: "Springboot and Reactjs",
      link: "https://premium-reserve.vercel.app/",
      date: "Dec 29,2025",
      image: PremiumReserve,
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
      image: naijamed,
    },
    {
      id: 2,
      name: "instagram Clone",
      frameWork: "Flutter",
      link: "https://github.com/lisaemesowum/instragram_app",
      date: "Mar 27, 2026",
      image: flutter,
    },
    {
      id: 3,
      name: "Event Booking Api",
      frameWork: "Django",
      link: "https://github.com/lisaemesowum/Event-Booking-Api",
      date: "Aug 10, 2026",
      image: django,
    },
    {
      id: 4,
      name: "PhoneStore",
      frameWork: "Reactjs",
      link: "https://phonevendor.vercel.app/",
      date: "december 20, 2026",
      image: phoneStore,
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
