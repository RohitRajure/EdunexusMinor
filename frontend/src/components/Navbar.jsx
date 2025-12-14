import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
import Edulogo from "../../public/assets/Edulogo.jpg";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/signin");
  };

  const initial = user?.name?.charAt(0)?.toUpperCase();

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* LEFT: LOGO */}
        <div className="nav-left">
          <Link to="/" className="brand">
            <img src={Edulogo} alt="EduNexus" />
          </Link>
        </div>

        {/* CENTER: LINKS */}
        <div className={`nav-center ${menuOpen ? "show" : ""}`}>
          <NavLink to="/" className="nav-options">Home</NavLink>
          <NavLink to="/courses" className="nav-options">Courses</NavLink>
          <NavLink to="/progress" className="nav-options">Progress</NavLink>
          <NavLink to="/vision" className="nav-options">Vision</NavLink>
          <NavLink to="/chatbot" className="nav-options">Edubot</NavLink>
          <NavLink to="/notes" className="nav-options">Notes</NavLink>
          <NavLink to="/certificates" className="nav-options">Certificates</NavLink>
          <NavLink to="/other" className="nav-options">Options</NavLink>
          <NavLink to="/about" className="nav-options">About</NavLink>
          <NavLink to="/contact" className="nav-options">Contact</NavLink>
        </div>

        {/* RIGHT: AUTH / USER */}
        <div className="nav-right">
          {!user ? (
            <>
              <Link to="/signup" className="btn signup-btn">Sign Up</Link>
              <Link to="/signin" className="btn signin-btn">Sign In</Link>
            </>
          ) : (
            <>
              <div className="user-circle">{initial}</div>
              <button className="logout-btn" onClick={logout}>Logout</button>
            </>
          )}
        </div>

        {/* HAMBURGER */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </header>
  );
}
