// import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Link, useLocation } from "react-router-dom";
import "../App.css";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Navbar() {
    const location = useLocation();
 useEffect(() => {
   AOS.init({
     duration: 800, // animation duration
     easing: "ease-in-out",
     once: true, // whether animation should happen only once
   });
 }, []);
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg fixed-top shadow-sm custom-navbar">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Logo */}
          <Link className="navbar-brand" to="/">
            <img
              src="/i5.png"
              alt="Logo"
              className="d-inline-block align-text-top logo-hover"
              data-aos="fade-right"
            />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nav Links */}
          <div
            className="collapse navbar-collapse justify-content-center"
            id="navbarNav"
            data-aos="zoom-in"
          >
            <ul className="navbar-nav d-flex justify-content-center align-items-center px-3 py-2 ul">
              <li className="nav-item">
                <Link
                  to="/"
                  className={`nav-link fw-semibold px-4 py-2 ${
                    location.pathname === "/" ? "active-link" : ""
                  }`}
                >
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/about"
                  className={`nav-link fw-semibold px-4 py-2 ${
                    location.pathname === "/about" ? "active-link" : ""
                  }`}
                >
                  About
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/aicc"
                  className={`nav-link fw-semibold px-4 py-2 ${
                    location.pathname === "/aicc" ? "active-link" : ""
                  }`}
                >
                  AICC
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/services"
                  className={`nav-link fw-semibold px-4 py-2 ${
                    location.pathname === "/services" ? "active-link" : ""
                  }`}
                >
                  Services
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/talent"
                  className={`nav-link fw-semibold px-4 py-2 ${
                    location.pathname === "/talent" ? "active-link" : ""
                  }`}
                >
                  Talent
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/team"
                  className={`nav-link fw-semibold px-4 py-2 ${
                    location.pathname === "/team" ? "active-link" : ""
                  }`}
                >
                  Team
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/contactus"
                  className={`nav-link fw-semibold px-4 py-2 ${
                    location.pathname === "/contactus" ? "active-link" : ""
                  }`}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA Button */}
          <div className="d-flex ms-3" data-aos="fade-left">
            <Link to="/contactus" className="btn fw-bold cta-btn">
              Let’s talk
            </Link>
          </div>
        </div>{" "}
      </nav>
    </>
  );
}

export default Navbar;
