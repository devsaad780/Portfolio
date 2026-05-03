import { useState } from "react";
import "./Navbar.css";

export default function Navbar({ logo, links }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar mt-6">
      <a href="#home" className="navbar-logo">
        <img src="/s-logo.png" alt="Logo" className="navbar-logo-img" />
        {logo} <span className="navbar-logo-dot">.</span>
      </a>

      {/* Hamburger Button */}
      <button
        className="hamburger"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span className={isMenuOpen ? "open" : ""}></span>
        <span className={isMenuOpen ? "open" : ""}></span>
        <span className={isMenuOpen ? "open" : ""}></span>
      </button>

      <ul className={`navbar-links ${isMenuOpen ? "active" : ""}`}>
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.url}
              className="navbar-link"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
