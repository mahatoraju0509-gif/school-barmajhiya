import { useState } from "react";
import { Link } from "react-router-dom";
import schoolLogo from "../assets/logo.jpg";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <img src={schoolLogo} alt="Shree Secondary School Logo" className="navbar-logo" />
          <div className="navbar-title-wrap">
            <span className="navbar-title">Shree Secondary School</span>
            <span className="navbar-subtitle">Barmajhiya, Dhanusha</span>
          </div>
        </div>

        <button
          className={"navbar-hamburger" + (menuOpen ? " open" : "")}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {menuOpen && <div className="navbar-overlay" onClick={() => setMenuOpen(false)}></div>}

        <div className={"navbar-links" + (menuOpen ? " open" : "")}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#teachers" onClick={() => setMenuOpen(false)}>Teachers</a>
          <a href="#notices" onClick={() => setMenuOpen(false)}>Notices</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
          <Link to="/developer" onClick={() => setMenuOpen(false)}>Developer</Link>
          <Link to="/admin/login" className="navbar-admin-btn" onClick={() => setMenuOpen(false)}>Admin</Link>
        </div>
      </div>
    </nav>
  );
}