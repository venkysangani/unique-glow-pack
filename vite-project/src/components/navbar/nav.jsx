import React, { useState } from "react";
import "./nav.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
 
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
 
  return (
    <header className="navbar" >
      {/* Left Side - Logo and Brand */}
     <div className="navbar-1" onClick={() => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  }}
  style={{ cursor: "pointer" }}
>
  <div id="large_logo"></div>
  <div id="small_logo"></div>
</div>

      {/* Mobile Hamburger */}
      <button
        className="hamburger"
        onClick={toggleMenu}
        aria-label="Toggle Navigation"
      >
        <span className="material-symbols-outlined">
          {isMenuOpen ? "close" : "menu"}
        </span>
      </button>

      {/* Right Side - Navigation Links */}
      <nav className={`navbar-2 ${isMenuOpen ? "active" : ""}`}>
        <a
          className="nav-item"
          href="#home"
          onClick={() => setIsMenuOpen(false)}
        >
          Home
        </a>
        <a
          className="nav-item"
          href="#products"
          onClick={() => setIsMenuOpen(false)}
        >
          Products
        </a>
        <a
          className="nav-item"
          href="#about"
          onClick={() => setIsMenuOpen(false)}
        >
          About
        </a>
        <a
          className="nav-item"
          href="#contact"
          onClick={() => setIsMenuOpen(false)}
        >
          Contact
        </a>
        <a
          className="nav-item cta"
          href="#inquiry"
          onClick={() => setIsMenuOpen(false)}> 
          Get Quote
        </a>
      </nav>
    </header>
  );
};

export default Navbar;