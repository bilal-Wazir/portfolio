import React from "react";
import { ReactTyped } from "react-typed";
import './home.css'

function Home() {
  return (
    <section id="home">
      {/* ===== HERO TEXT ===== */}
      <div className="home-content">
        <h2>
          Hi, <span className="wave"></span> I'm{" "}
          <span className="highlight">
            <ReactTyped
              strings={[
                "Muhammad Bilal",
                "a WEB Developer",
                "a MERN Stack Developer",
              ]}
              typeSpeed={80}
              backSpeed={60}
              loop
            />
          </span>
        </h2>

        <p>
          I build modern, responsive, and user-friendly web experiences using
          React.js and Bootstrap.
        </p>

        <div className="home-buttons">
  <a
    href="https://github.com/bilal-Wazir"
    target="_blank"
    rel="noopener noreferrer"
  >
    View My Work
  </a>

  <a
    href="project_pics/Bilal_Resume (1).pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    View CV
  </a>
</div>
      </div>

      {/* ===== PROFILE IMAGE ===== */}
      <div id="profile">
        <img src="/project_pics/portfolio.jpg" alt="Muhammad Bilal" />

      </div>
    </section>
  );
}

export default Home;
