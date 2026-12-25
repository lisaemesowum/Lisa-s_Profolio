import React from "react";
import "../pages/styling/home.css";
import { FaInstagram, FaLinkedin, FaYoutube, FaGithub } from "react-icons/fa6";
import { PiFlyingSaucerBold } from "react-icons/pi";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoCodeSlashSharp ,IoCode} from "react-icons/io5";
import { TbBrandReactNative } from "react-icons/tb";
import { PiShoppingCartFill } from "react-icons/pi";
import { FaReact } from "react-icons/fa";
import Lisa from "../../assets/icon/lisaemesowuma.png";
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
          <div className="welcome-container">
              <IoCode /> <h1>Welcome to my portfolio</h1> <IoCodeSlashSharp />
            </div>
        <div className="container">
          <div className="container-area">
             <h1 className="home-name">Hi, I'm </h1>
          <h1 className="home-name-lisa">Lisa <span>Emesowum Amarachi</span></h1>
          <p className="home-fullstack"><FaReact color="blue" /> Full-Stack Software Developer <TbBrandReactNative   color="#10B981"/> </p>
          <p className="home-paragraph">
            Software Engineering Student & Tech Explorer.I build modern, responsive and high-performing websites and mobile apps that helps business grow.
          </p>
          </div>
          {/* ----------------- buttons ------------------------------- */}
          <div className="buttons-container">
            <div className="viewwork-container">
              <button><PiFlyingSaucerBold />Hire Me Now <FaArrowRightLong /></button>
            </div>
            <div className="Buy-container">
              <button><PiShoppingCartFill />Buy a Website Template</button>
            </div>
          </div>
           {/* social links ----------------------------------------------------*/}
                  <div className={`social-links ${theme}`}>
                    {/* INSTAGRAM -------------- */}
          
                    <a
                      href="https://www.instagram.com/kinglisa_1?igsh=eGw0ZGFobDV1bTVo&utm_source=qr"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaInstagram />
                    </a>
          
                    {/* LINKEDIN -------------------- */}
                    <a
                      href="https://linkedin.com/in/lisa-emesowum-a4630835a"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaLinkedin />
                    </a>
          
                    {/* YOUTUBE --------------------------- */}
          
                    <a
                      href="https://www.youtube.com/channel/UCKUjYxrOSiJuGgOgo4ODfcQ"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaYoutube />
                    </a>
          
                    {/* GITHUB ---------------------- */}
          
                    <a href="https://github.com/lisaemesowum">
                      <FaGithub />
                    </a>
                  </div>
        </div>
        
      </div>
      

      {/* <div className="cv-area">
        <a
          href="/Lisa_Emesowum_CV.pdf"
          download="Lisa_Emesowum_CV.pdf"
          className={`download-btn ${theme}`}
        >
          CV
        </a>
      </div> */}
      {/* moving skills */}
      {/* <div className={`home-skills-container ${theme}`}>
        <h1 className={`home-skills-text ${theme}`}>Tech Stack</h1>
        <div className={`ticker-wrapper ${theme}`}>
          <div className="home-skills-loop">
            {skills.map((items) => (
              <div key={items.id} className="home-skill-card">
                <img src={items.skills} alt="skill icon" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div> */}
    </>
  );
}

export default Home;
