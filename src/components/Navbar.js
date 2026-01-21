import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "../App.css";
import '../tailwind-output.css';

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const { language, setLanguage } = useLanguage();

  // Function to toggle language
  const toggleLanguage = () => {
    setLanguage(language === "en" ? "jp" : "en");
    setMobileMenu(false); // ✅ close menu when switching language
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <span>防災 Quiz</span>
        </Link>

        {/* Hamburger */}
        <div
          className={`hamburger ${mobileMenu ? "active" : ""}`}
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation links */}
        <nav className={`nav-links ${mobileMenu ? "open" : ""}`}>
          <ul>
            <li>
              <Link to="/" onClick={() => setMobileMenu(false)}>Home</Link>
            </li>
            <li>
              <Link to="/learning" onClick={() => setMobileMenu(false)}>Learning</Link>
            </li>
            <li>
              <Link to="/quiz" onClick={() => setMobileMenu(false)}>Quiz</Link>
            </li>

            {/* Language toggle closes menu too */}
            <li onClick={toggleLanguage} style={{ cursor: "pointer" }}>
              {language === "en" ? "EN" : "JP"}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
