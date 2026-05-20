import React, { useState } from "react";
import { useAuth } from "../AuthContext";
import "./Navbar.css";

function Navbar({ navigate, currentPage }) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("home");
  };

  const navTo = (page) => {
    navigate(page);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand" onClick={() => navTo("home")}>
          <span className="navbar-logo">◆</span>
          <span className="navbar-title">ALULA LIVE MAP</span>
        </div>
        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
        <div className={`navbar-links ${menuOpen ? "navbar-links-open" : ""}`}>
          <span className={`nav-link ${currentPage === "home" ? "active" : ""}`} onClick={() => navTo("home")}>Map</span>
          <span className={`nav-link ${currentPage === "events" ? "active" : ""}`} onClick={() => navTo("events")}>Events</span>
          <span className={`nav-link ${currentPage === "places" ? "active" : ""}`} onClick={() => navTo("places")}>Places</span>
          {user ? (
            <>
              <span className={`nav-link ${currentPage === "saved" ? "active" : ""}`} onClick={() => navTo("saved")}>Saved</span>
              <span className="nav-user">Hi, {user.name}</span>
              <button className="nav-btn" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <button className="nav-btn" onClick={() => navTo("login")}>Sign In</button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
