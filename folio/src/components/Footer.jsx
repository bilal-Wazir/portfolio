import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="py-4 mt-5"
      style={{
        background: "linear-gradient(180deg, #ffffff, #eef5ff)",
        borderTop: "1px solid rgba(0, 0, 0, 0.05)",
      }}
    >
      <div className="container text-center">
        {/* Name or Logo */}
        <h5 className="fw-bold text-primary mb-2">Muhammad Bilal</h5>
        <p className="text-muted mb-3">
          Web Developer | MERN Stack Enthusiast | Passionate about building modern web solutions
        </p>

        {/* Social Links */}
        <div className="d-flex justify-content-center gap-3 mb-3">
          <a
            href="mailto:muhammadbilal@example.com"
            className="text-secondary fs-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaEnvelope />
          </a>
          <a
            href="https://github.com/bilal-wazir"
            className="text-secondary fs-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-bilal-a1201a373?"
            className="text-secondary fs-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
        </div>

        {/* Divider Line */}
        <hr style={{ width: "60%", margin: "10px auto", opacity: "0.3" }} />

        {/* Copyright */}
        <p className="text-muted small mb-0">
          © {new Date().getFullYear()} Muhammad Bilal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
