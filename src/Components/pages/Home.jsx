import React from "react";
import "../pages/styling/home.css";
import bubble from "../../assets/images/bubble.png";
import Lisa from "../../assets/images/coverPhoto_Lisa.png";

function Home({ theme }) {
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
    </>
  );
}

export default Home;
