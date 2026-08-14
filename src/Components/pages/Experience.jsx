import React from "react";
import "../pages/styling/Experience.css";
import { PiHandTap } from "react-icons/pi";
function Experience({ theme }) {
  const title = [];
  return (
    <div className={`Experience-container ${theme}`}>
      {/* up */}
      <div className={`experience-content ${theme}`}>
        <h2> WELCOME TO MY EXPERIENCE </h2>
        <p className="experienceText">
          I created this page for my fellow students who want to learn how to
          code and want to know about people's experiences in Tech. Learn how I
          coped with studying coding, even though it wasn't what I liked at
          first. Follow my journey from my very first day of learning to where I
          am now, and get inspired to keep improving.
        </p>
        <h3 className={`youtubeText ${theme}`}>
          My Youtube channel
          <a
            href="https://youtube.com/@kinglisa10?si=noSf7wHWZXO2MpgW"
            target="_blank" // → opens in a new tab, so they don’t leave your site.
            rel="noopener noreferrer"
          >
            {" "}
            KingLisa10
            <PiHandTap className={`experiance-tap ${theme}`} />
          </a>
        </h3>
      </div>
      <div className="experience-grid-container">
        <div className="experience-grid">1</div>
        <div className="experience-grid">2</div>
        <div className="experience-grid">3</div>
        <div className="experience-grid">4</div>
        <div className="experience-grid">5</div>
        <div className="experience-grid">6</div>
        <div className="experience-grid">7</div>
      </div>
    </div>
  );
}

export default Experience;
