import React from "react";
import { NavLink } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./style.css"; // or your header-specific css

const Header = () => {
  return (
    <>
      {/* ===== HEADER ===== */}
      <div className="header-container">
        <div className="header-left">
          <img src="/images/logo.jpg" alt="Company Logo" />
          <div className="company-info">
            <h1>महाद्वार महिला गृहउद्योग</h1>
            <div className="details">
              <i className="fa-solid fa-location-dot"></i>
              <span>Ichalkaranji, Maharashtra</span>
            </div>
          </div>
        </div>
        <div className="header-right">
          <button className="view-button">
            <i className="fa-solid fa-phone"></i> View Mobile Number
          </button>
        </div>
      </div>

      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <ul className="nav-links">
          <li>
            <NavLink to="/" id="home" className={({ isActive }) => (isActive ? "active" : "")}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" className={({ isActive }) => (isActive ? "active" : "")}>
              Products
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
              Contact
            </NavLink>
          </li>
        </ul>

        <div className="nav-right">
          <div className="search-box">
            <i className="fa-solid fa-magnifying-glass search-icon"></i>
            <input type="text" placeholder="Search Products/Services" />
          </div>
          <div className="contact-supplier">
            <button className="contact-button">
              <i className="fa-solid fa-paper-plane"></i> Contact Supplier
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
