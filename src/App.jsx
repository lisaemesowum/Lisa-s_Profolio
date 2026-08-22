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
// remove
import Chatbot from "./Components/pages/Chatbot";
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

    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);

  return (
    <>
      <div className={`App ${theme}`}>
        <BrowserRouter>
          {/* for the prop */}
          <Navbar theme={theme} setTheme={setTheme} />
          <Routes>
            <Route path="/" element={<Home theme={theme} />} />
            <Route path="/About" element={<About theme={theme} />} />
            <Route path="/Experience" element={<Experience  theme={theme}/>} />
            <Route path="/Projects" element={<Projects theme={theme} />} />
            <Route path="/Resume" element={<Resume  theme={theme}/>} />
            <Route path="/Contact" element={<Contact theme={theme} />} />
            <Route path="/Footer" element={<Footer  theme={theme}/>} />
            <Route path="/Chatbot" element={<Chatbot/>}/>
          </Routes>
          <Footer />
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
