import { Link } from "react-router-dom";
import schoolLogo from "../assets/logo.jpg";
import "./Navbar.css";

export default function Navbar() {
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
        <div className="navbar-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#teachers">Teachers</a>
          <a href="#notices">Notices</a>
          <a href="#gallery">Gallery</a>
          <Link to="/developer">Developer</Link>
          <Link to="/admin/login" className="navbar-admin-btn">Admin</Link>
        </div>
      </div>
    </nav>
  );
}