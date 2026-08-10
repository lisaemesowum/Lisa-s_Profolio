import React from "react";
import "../pages/styling/home.css";
import bubble from "../../assets/images/bubble.png";
function Home() {
  return (
    <div className="home">
      <div className="container">
        <img  src={bubble}/>
        <h1 className="homeText">Hello!</h1>
        {/* text */}
        <h1 className="home-name">I'm Lisa Emesowum</h1>
        <p className="home-paragraph">
          Software Engineering Student & Tech Explorer. I love pushing
          boundaries, trying out new frameworks, and turning fresh ideas into
          functional code.
        </p>
      </div>
    </div>
  );
}

export default Home;
