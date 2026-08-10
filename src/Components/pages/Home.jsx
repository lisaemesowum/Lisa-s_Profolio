import React from "react";
import "../pages/styling/home.css";
import bubble from "../../assets/images/bubble.png";
import Lisa from "../../assets/images/coverPhoto_Lisa.png";
function Home() {
  return (
    <>
      <div className="home">
        <div className="container">
          <img src={bubble} />
          <h1 className="homeText">Hello!</h1>
          {/* text */}
          <h1 className="home-name">I'm Lisa Emesowum</h1>
          <p className="home-paragraph">
            Software Engineering Student & Tech Explorer. I love pushing
            boundaries, trying out new frameworks, and turning fresh ideas into
            functional code.
          </p>
          {/* image */}
          <div className="home_container">
            <div className="home_image">
              <img src={Lisa} alt="Lisa cover photo" />
            </div>
          </div>
        </div>
      </div>
      \{/* circle */}
      <div className="cv-area">
        <a
          href="/Lisa_Emesowum_CV.pdf"
          download="Lisa_Emesowum_CV.pdf"
          className="download-btn"
        >
          CV
        </a>
      </div>
    </>
  );
}

export default Home;
