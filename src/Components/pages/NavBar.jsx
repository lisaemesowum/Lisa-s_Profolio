import React, { useRef } from "react";
// === importing my router
import { FaHandPointRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Logodark from "../../assets/images/Logodark (2).png";
import LogoWhite from "../../assets/images/LogoWhite (2).png";
// ===== css
import "../pages/styling/Navbar.css";
// icons
import { FaBars, FaTimes } from "react-icons/fa";

// toggle for darkmode and light mode
import { MdDarkMode, MdLightMode } from "react-icons/md";

function NavBar({ theme, setTheme }) {
  //
  const navRef = useRef();
  const showNavbar = () => {
    navRef.current.classList.toggle("responsive_nav");
  };
  const closeNavbar = () => {
    navRef.current.classList.remove("responsive_nav");
  };
  // when you click the button it will change the theme from light to dark and vice versa
  const toggleTheme = () => {
    theme === "light" ? setTheme("dark") : setTheme("light");
    closeNavbar();
  };
  return (
    <header className="nav-bar">
      {/* logo ==========*/}
      {/* change to logo white : logo_white */}
      <img
        src={theme === "light" ? LogoWhite : Logodark}
        alt="Logo"
        className="logo-img"
      />
      <nav ref={navRef}>
        {/* ------------------------- */}
        {/* ------- icons--------------------------- */}
        <ul>
          <li>
            <NavLink to="/" onClick={closeNavbar}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/About" onClick={closeNavbar}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/Experience" onClick={closeNavbar}>
              Experience
            </NavLink>
          </li>
          <li>
            <NavLink to="/Projects" onClick={closeNavbar}>
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink to="/Resume" onClick={closeNavbar}>
              Resume
            </NavLink>
          </li>
          <li>
            <NavLink to="/Contact" onClick={closeNavbar}>
              Contact
            </NavLink>
          </li>
        </ul>
        {/* dark mode amd light mode */}
        <button onClick={toggleTheme} className="dark-mode-btn">
          {/* for dark mode and light mode icons */}
          {theme === "light" ? (
            <MdLightMode className="LightMODE" />
          ) : (
            <MdDarkMode className="DarkMODE" color="#6b3f1f" />
          )}
        </button>

        {/* ------------- responsive ----------- */}
        <button onClick={closeNavbar} className="nav-btn nav-close-btn">
          <FaTimes />
        </button>

        {/* hire me button */}
        <a href="/Contact" onClick={closeNavbar}>
          <button className="nav-hirebtn">
            Hire Me <FaHandPointRight />
          </button>
        </a>
      </nav>
      <button className="nav-btn" onClick={showNavbar}>
        <FaBars />
      </button>
    </header>
  );
}

export default NavBar;
