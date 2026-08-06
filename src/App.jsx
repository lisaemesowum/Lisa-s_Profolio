import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./Components/pages/NavBar";
import Home from "./Components/pages/Home";
import About from "./Components/pages/About";
import Experience from "./Components/pages/Experience";
import Projects from "./Components/pages/Projects";
import Resume from "./Components/pages/Resume";
import Contact from "./Components/pages/ContactUs";
import Footer from "./Components/pages/Footer";
// router
import {
  BrowserRouter as Router,
  Routes,
  Route,
  BrowserRouter,
} from "react-router-dom";
function App() {
  // save it in local storage so that when you refresh the page it will still be in dark mode or light mode
  const currentTheme = localStorage.getItem("current_theme");
  // for the dark mode and light mode
  const [theme, setTheme] = useState(currentTheme ? currentTheme : "light");

  useEffect(() => {
    localStorage.setItem("current_theme", theme);
  }, [theme]);

  return (
    <>
      <div className={`App ${theme}`}>
        <BrowserRouter>
          {/* for the prop */}
          <Navbar theme={theme} setTheme={setTheme} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/About" element={<About />} />
            <Route path="/Experience" element={<Experience />} />
            <Route path="/Projects" element={<Projects />} />
            <Route path="/Resume" element={<Resume />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Footer" element={<Footer />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
