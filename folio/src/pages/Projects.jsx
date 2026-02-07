import React, { useEffect, useState } from "react";
import axios from "axios";
import "animate.css";

function Projects() {
  const [projects, setProjects] = useState([]);

  // Fetch projects from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section
      id="projects"
      className="py-5"
      style={{ background: "linear-gradient(180deg, #f4f8ff 0%, #ffffff 100%)" }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">My Projects</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "600px" }}>
            A selection of my recent work built with modern web technologies.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <div
              className="col-md-6 col-lg-4 animate__animated animate__fadeInUp"
              style={{ animationDelay: `${index * 0.2}s` }}
              key={project._id} // use _id from MongoDB
            >
              <div
                className="card border-0 shadow-sm h-100"
                style={{
                  transition: "transform 0.4s ease, box-shadow 0.4s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 12px 25px rgba(0, 0, 0, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 6px 15px rgba(0, 0, 0, 0.08)";
                }}
              >
                {project.img && (
                  <img
                    src={`http://localhost:5000/uploads/${project.img}`}
                    className="card-img-top"
                    alt={project.title}
                    style={{
                      height: "200px",
                      objectFit: "cover",
                      borderTopLeftRadius: "0.5rem",
                      borderTopRightRadius: "0.5rem",
                    }}
                  />
                )}

                <div className="card-body">
                  <h5 className="card-title fw-bold text-primary">{project.title}</h5>
                  <p className="card-text text-secondary">{project.desc}</p>
                  <p className="small text-muted mb-3">
                    <strong>Tools:</strong> {project.tools}
                  </p>
                  <a
                    href={project.link}
                    className="btn btn-outline-primary rounded-pill px-3"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
