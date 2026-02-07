import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    // if not on home page, navigate to it first
    if (location.pathname !== "/") {
      navigate("/", { replace: true });
      // wait a moment then scroll
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-bold text-primary fs-4" to="/">
          Muhammad Bilal
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <button
                className="btn nav-link text-secondary fw-semibold mx-2"
                onClick={() => scrollToSection("home")}
              >
                Home
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn nav-link text-secondary fw-semibold mx-2"
                onClick={() => scrollToSection("about")}
              >
                About
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn nav-link text-secondary fw-semibold mx-2"
                onClick={() => scrollToSection("projects")}
              >
                Projects
              </button>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link text-secondary fw-semibold mx-2"
                to="/login"
              >
                Add Project
              </Link>
            </li>
          </ul>

          <button
            className="btn btn-primary ms-lg-3 px-4 rounded-pill"
            onClick={() => scrollToSection("contact")}
          >
            Contact Me
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
