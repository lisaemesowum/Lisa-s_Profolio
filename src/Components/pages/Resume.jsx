import React from "react";
import {
  FaDownload,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaGraduationCap,
  FaBriefcase,
  FaCode,
  FaLaptopCode,
} from "react-icons/fa";

import {
  SiJavascript,
  SiReact,
  SiDjango,
  SiPostgresql,
  SiFirebase,
} from "react-icons/si";

import "../../Components/pages/styling/Resume.css";

function Resume() {
  const skills = [
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "React.js", icon: <SiReact /> },
    { name: "React Native", icon: <SiReact /> },
    { name: "Python", icon: <FaCode /> },
    { name: "Django", icon: <SiDjango /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "Firebase", icon: <SiFirebase /> },
    { name: "HTML5", icon: <FaCode /> },
    { name: "CSS3", icon: <FaCode /> },
  ];

  return (
    <div className="resume-page">
      {/* RESUME HEADER */}
      <div className="resume-header">
        <div className="resume-header-content">
          <span className="resume-subtitle">
            <FaLaptopCode /> MY PROFESSIONAL PROFILE
          </span>

          <h1>
            My <span>Resume</span>
          </h1>

          <p>
            A passionate Full-Stack Software Developer dedicated to building
            modern websites, mobile applications and innovative digital
            solutions.
          </p>

          <a href="/Lisa-Amarachi-CV.pdf" download className="resume-download">
            <FaDownload /> Download CV
          </a>
        </div>

        <div className="resume-header-image">
          <div className="resume-image-circle">
            <FaCode />
          </div>
          <div className="resume-floating-card">
            <FaLaptopCode />
            <span>Software Developer</span>
          </div>
        </div>
      </div>

      {/* PERSONAL INFORMATION */}
      <section className="resume-info">
        <div className="resume-info-item">
          <FaEnvelope />
          <div>
            <small>Email Address</small>
            <p>lisaemesowum7@gmail.com</p>
          </div>
        </div>

        <div className="resume-info-item">
          <FaMapMarkerAlt />
          <div>
            <small>Location</small>
            <p>Port Harcourt, Nigeria</p>
          </div>
        </div>

        <div className="resume-info-item">
          <FaGithub />
          <div>
            <small>GitHub</small>
            <a href="https://github.com/lisaemesowum">View Profile</a>
          </div>
        </div>
      </section>

      {/* MAIN RESUME CONTENT */}
      <div className="resume-content">
        <div className="resume-left">
          {/* ABOUT */}
          <section className="resume-section">
            <h2>
              <FaCode /> Professional Summary
            </h2>

            <p>
              I am a software developer with a passion for creating functional,
              responsive and user-friendly digital experiences. I have
              experience developing web and mobile application projects using
              modern technologies and continuously improving my technical
              skills.
            </p>
          </section>

          {/* EDUCATION */}
          <section className="resume-section">
            <h2>
              <FaGraduationCap /> Education
            </h2>

            <div className="resume-timeline">
              <div className="resume-timeline-item">
                <span>APTECH</span>
                <h3>Advanced Diploma in Software Engineering</h3>
                <p>
                  Professional software engineering training covering
                  programming and application development.
                </p>
              </div>
            </div>
          </section>

          {/* EXPERIENCE */}
          <section className="resume-section">
            <h2>
              <FaBriefcase /> Experience & Projects
            </h2>

            <div className="resume-timeline">
              <div className="resume-timeline-item">
                <span>PERSONAL PROJECT</span>
                <h3>NaijaMeds</h3>
                <p>
                  Healthcare application project developed to provide digital
                  healthcare solutions.
                </p>
              </div>

              <div className="resume-timeline-item">
                <span>DEVELOPMENT PROJECT</span>
                <h3>Club Connect</h3>
                <p>
                  Working on a platform that connects users and event
                  organizers.
                </p>
              </div>

              <div className="resume-timeline-item">
                <span>PORTFOLIO PROJECT</span>
                <h3>Personal Portfolio Website</h3>
                <p>
                  Designing and developing a professional portfolio to showcase
                  my work and services.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* SKILLS */}
        <div className="resume-right">
          <section className="resume-section">
            <h2>
              <FaLaptopCode /> Technical Skills
            </h2>

            <p className="resume-skills-description">
              Technologies and tools I work with:
            </p>

            <div className="resume-skills-grid">
              {skills.map((skill, index) => (
                <div className="resume-skill-card" key={index}>
                  <span>{skill.icon}</span>
                  <p>{skill.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* GOALS */}
          <section className="resume-section">
            <h2>Career Goals</h2>

            <ul className="resume-goals">
              <li>Grow as a professional software engineer.</li>
              <li>Build innovative digital products.</li>
              <li>Gain practical industry experience.</li>
              <li>Collaborate on meaningful projects.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Resume;
