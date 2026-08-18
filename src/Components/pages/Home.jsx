import React from "react";
import "../pages/styling/home.css";
import bubble from "../../assets/images/bubble.png";
import Lisa from "../../assets/images/coverPhoto_Lisa.png";
import Html from "../../assets/skills/Html .png";
import Css from "../../assets/skills/Css.png";
import django from "../../assets/skills/django.png";
import PostgreSql from "../../assets/skills/PostgreSql.png";
import java from "../../assets/skills/java.png";
import Reactjs from "../../assets/skills/Reactjs (2).png";
function Home({ theme }) {
  const skills = [
    {
      id: 1,
      skills: Html,
    },
    {
      id: 2,
      skills: Css,
    },
    {
      id: 3,
      skills: PostgreSql,
    },
    {
      id: 4,
      skills: Reactjs,
    },
    {
      id: 5,
      skills: java,
    },
    {
      id: 6,
      skills: django,
    },
  ];
  return (
    <>
      <div className={`home ${theme}`}>
        <div className="container">
          <img src={bubble} alt="Bubble decoration" />
          <h1 className="homeText">Hello!</h1>

          <h1 className="home-name">I'm Lisa Emesowum Amarachi</h1>
          <p className="home-paragraph">
            Software Engineering Student & Tech Explorer. I love pushing
            boundaries, trying out new frameworks, and turning fresh ideas into
            functional code.
          </p>

          <div className={`home_container ${theme}`}>
            <div className="home_image">
              <img src={Lisa} alt="Lisa cover photo" />
            </div>
          </div>
        </div>
      </div>

      <div className="cv-area">
        <a
          href="/Lisa_Emesowum_CV.pdf"
          download="Lisa_Emesowum_CV.pdf"
          className={`download-btn ${theme}`}
        >
          CV
        </a>
      </div>
      {/* moving skills */}
      <div className={`home-skills-container ${theme}`}>
        <h1 className={`home-skills-text ${theme}`}>Tech Stack</h1>
        <div className={`ticker-wrapper ${theme}`}>
          <div className="home-skills-loop">
            {/* Tip: Duplicate this array map once if you want a seamless infinite loop gap closure */}
            {skills.map((items) => (
              <div key={items.id} className="home-skill-card">
                <img src={items.skills} alt="skill icon" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
