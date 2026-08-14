import React from "react";
import "../pages/styling/About.css";
import { FaInstagram, FaLinkedin, FaYoutube, FaGithub } from "react-icons/fa6";
import { MdRoundaboutRight } from "react-icons/md";
import LisaAbout from "../../assets/images/LisaAbout.png";
import { PiButterflyDuotone } from "react-icons/pi";
function About({ theme }) {
  return (
    <div className={`about-container ${theme}`}>
      {/* left side */}

      <div className={`about-image ${theme}`}>
        {/* phto */}
        <img src={LisaAbout} alt="Lisa Emesowum" />

        <div className={`image-name ${theme}`}>
          <h2 className={`about-texts ${theme}`}>Lisa Emesowum <PiButterflyDuotone /></h2>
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
          , a passionate and motivated developer currently studing full-stack
          web development at Aptech. i'm committed to mastering both frontend
          and backend technologies.
        </p>

        <p className={`about-text ${theme}`}>
          Right now, i'm exploring every side of web development to find my
          perfect fit. my goal is to build real world project, secure my very
          first tech job, and one day create something impactful under my own
          name.
        </p>

        <p className={`about-text ${theme}`}>
          I thrive on learning quickly, solving challenges, and improving every
          day, one thing i am sure about myself is onces i am giving a project,
          i dont sleep till am done.
        </p>

        <p className={`about-text ${theme}`}>
          In as much i love to code, i also enjoy watching and playing my
          favourite sports, football and basketball.
        </p>

        <p className={`about-text ${theme}`}>Let's connect, build, and create something awesome together</p>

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
  );
}

export default About;
