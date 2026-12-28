import React from "react";
import "../pages/styling/About.css";
import { FaInstagram, FaLinkedin, FaYoutube, FaGithub } from "react-icons/fa6";
import { IoMdCheckmark } from "react-icons/io";
import { MdRoundaboutRight } from "react-icons/md";
import LisaAbout from "../../assets/images/LisaAbout.png";
import { PiButterflyDuotone } from "react-icons/pi";
function About({ theme }) {
  const milestones = [
    {
      year: "Feb 2025",
      description: "Started my journey in Software Development with Aptech",
    },
    {
      year: "March 2025",
      description:
        "Cried because i was not getting it, thinking i was dumb after they give Task",
    },
    {
      year: "April-Sep 2025",
      description: "Made show i studie hard to meet up",
    },
    {
      year: "2026",
      description:
        "Building real live projects, apps and getting the sense of programming",
    },
    {
      year: "2027",
      description:
        "After a long months of thinking the programming language to be good at found out am good at ReactJs,Djnago,React Native,Postgres,DevOpps,Data science",
    },
  ];
  return (
    <div className={`about-container ${theme}`}>
      {/* left side */}
      <div className={`about-image ${theme}`}>
        {/* phto */}
        <img src={LisaAbout} alt="Lisa Emesowum" />

        <div className={`image-name ${theme}`}>
          <h2 className={`about-texts ${theme}`}>
            Lisa Emesowum <PiButterflyDuotone />
          </h2>
          <p className={`about-texts ${theme}`}>FULL-STACK DEVELOPER</p>
        </div>
      </div>
      {/* right ------------------------ side --------------------- */}
      <div className={`about-content ${theme}`}>
        <h1 className={`about-text ${theme}`}>
          About me <MdRoundaboutRight />{" "}
        </h1>
        {/* about me text */}
        <p className={`about-text ${theme}`}>
          I'm{" "}
          <span className={`about-lisa ${theme}`}>
            <strong>Lisa Emesowum Amarachi</strong>
          </span>
          , a passionate and motivated developer currently studying full-stack
          web development at Aptech. I'm committed to mastering both frontend
          and backend technologies.
        </p>
        <p className={`about-text ${theme}`}>
          Right now, I'm exploring every side of web development to find my
          perfect fit. My goal is to build real-world projects, secure my very
          first tech job, and one day create something impactful under my own
          name.
        </p>
        <p className={`about-text ${theme}`}>
          I thrive on learning quickly, solving challenges, and improving every
          day. One thing I am sure about is that once I am given a project, I
          don't sleep until I'm done.
        </p>
        <p className={`about-text ${theme}`}>
          As much as I love to code, I also enjoy watching and playing my
          favorite sports, football and basketball.
        </p>
        <p className={`about-text ${theme}`}>
          Let's connect, build, and create something awesome together
        </p>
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
      {/* -------------------------------------side ====================================== */}
      <div className="aboutjourney">
        <h1>My Journey</h1>
        <div className="myjourney-about">
          {milestones.map((item, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-marker">
                <IoMdCheckmark />
              </div>
              <div className="timeline-content">
                <span className="year">{item.year}</span>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
