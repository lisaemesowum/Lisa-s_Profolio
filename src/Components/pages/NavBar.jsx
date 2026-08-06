import React from "react";
// === importing my router
import { NavLink } from "react-router-dom";
import LogoDark from "../../assets/images/LogoDark.png";
import LogoWhite from "../../assets/images/LogoWhite.png";
// ===== css
import "../pages/styling/NavBar.css";

// toggle for darkmode and light mode
import { MdDarkMode, MdLightMode } from "react-icons/md";

function NavBar({ theme, setTheme }) {
  // when you click the button it will change the theme from light to dark and vice versa
  const toggleTheme = () => {
    theme == "light" ? setTheme("dark") : setTheme("light");
  };
  return (
    <div className="nav-bar">
      {/* logo ==========*/}
      {/* change to logo white : logo_white */}
      <img
        src={theme == "light" ? LogoDark : LogoWhite}
        alt="Logo"
        className="logo-img"
      />
      {/* ------------------------- */}
      <ul>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/About">About</NavLink>
        </li>
        <li>
          <NavLink to="/Experience">Experience</NavLink>
        </li>
        <li>
          <NavLink to="/Projects">Projects</NavLink>
        </li>
        <li>
          <NavLink to="/Resume">Resume</NavLink>
        </li>
        <li>
          <NavLink to="/Contact">Contact</NavLink>
        </li>
      </ul>
      {/* dark mode amd light mode */}
      <button onClick={toggleTheme} className="dark-mode-btn">
        {/* for dark mode and light mode icons */}
        {theme == "light" ? <MdDarkMode /> : <MdLightMode />}
      </button>
      {/* ------------- responsive ----------- */}
      <button></button>
    </div>
  );
}

export default NavBar;
