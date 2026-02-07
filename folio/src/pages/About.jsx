import React from "react";

function About() {
  return (
    <section
      id="about"
      className="py-5"
      style={{
        background: "linear-gradient(180deg, #f4f8ff 0%, #ffffff 100%)",
      }}
    >
      <div className="container">
        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">About Me</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "600px" }}>
            A passionate software engineer dedicated to building modern, scalable, and
            user-friendly web applications.
          </p>
        </div>

        {/* Content Row (Text Left, Image Right) */}
        <div className="row align-items-center flex-md-row-reverse">
          {/* Profile Image */}
          <div className="col-md-5 text-center mb-4 mb-md-0">
            <img
              src="/project_pics/portfolio.jpg" // place your image in public/profile.jpg
              alt="Muhammad Bilal"
              className="img-fluid rounded-circle shadow-sm"
              style={{
                width: "230px",
                height: "230px",
                objectFit: "cover",
                border: "5px solid #fff",
              }}
            />
          </div>

          {/* About Text */}
          <div className="col-md-7">
            <h4 className="fw-semibold mb-3">Hi, I’m Muhammad Bilal 👋</h4>
            <p className="text-secondary">
              I’m a <strong>Full Stack Web Developer (MERN)</strong> passionate about
              creating seamless, efficient, and modern web applications. I enjoy turning
              complex ideas into functional, beautiful digital solutions.
            </p>
            <p className="text-secondary">
              I specialize in <strong>React, Node.js, Express.js, and MongoDB</strong>. My
              goal is to write clean, maintainable, and scalable code that delivers value
              and enhances user experience.
            </p>

            {/* Skills Badges */}
            <div className="mt-3">
              <span className="badge bg-primary me-2 mb-2">React</span>
              <span className="badge bg-success me-2 mb-2">Node.js</span>
              <span className="badge bg-info text-dark me-2 mb-2">MongoDB</span>
              <span className="badge bg-warning text-dark me-2 mb-2">Express.js</span>
              <span className="badge bg-dark me-2 mb-2">Git & GitHub</span>
            </div>

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              className="btn btn-outline-primary mt-4 px-4 rounded-pill"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
