import React, { useEffect, useState } from "react";
import axios from "axios";
import AddProject from "./AddProject"; // your Add Project component

function AdminPanel() {
  const [projects, setProjects] = useState([]);
  const [editingProject, setEditingProject] = useState(null);

  // ✅ Fetch all projects
  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/projects");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch projects");
    }
  };

  // ✅ Delete project
  const deleteProject = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await axios.delete(`http://localhost:5000/projects/${id}`);
        alert("Project deleted!");
        fetchProjects();
      } catch (err) {
        console.error(err);
        alert("Failed to delete project");
      }
    }
  };

  // ✅ Update project
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/projects/${editingProject._id}`,
        editingProject
      );
      alert("Project updated successfully!");
      setEditingProject(null);
      fetchProjects();
    } catch (err) {
      console.error(err);
      alert("Failed to update project");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 text-primary fw-bold">Admin Panel</h2>

      {/* ✅ Add Project Section */}
      <div className="card p-4 shadow-sm mb-5">
        <h4 className="text-secondary mb-3">Add New Project</h4>
        <AddProject onProjectAdded={fetchProjects} />
      </div>

      {/* ✅ Manage Projects Section */}
      <div className="card p-4 shadow-sm">
        <h4 className="text-secondary mb-4">Manage Projects</h4>

        {projects.length === 0 ? (
          <p className="text-center text-muted">No projects found.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped align-middle">
              <thead className="table-primary">
                <tr>
                  <th>Title</th>
                  <th>Tools</th>
                  <th>Description</th>
                  <th>Link</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((proj) => (
                  <tr key={proj._id}>
                    <td>{proj.title}</td>
                    <td>{proj.tools}</td>
                    <td>{proj.desc}</td>
                    <td>
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-decoration-none text-primary"
                      >
                        Visit
                      </a>
                    </td>
                    <td>
                      {proj.img && (
                        <img
                          src={`http://localhost:5000/uploads/${proj.img}`}
                          alt={proj.title}
                          style={{
                            width: "80px",
                            height: "60px",
                            objectFit: "cover",
                            borderRadius: "5px",
                          }}
                        />
                      )}
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => setEditingProject(proj)}
                      >
                        <i className="bi bi-pencil-square"></i> Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteProject(proj._id)}
                      >
                        <i className="bi bi-trash"></i> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ✅ Edit Project Modal */}
      {editingProject && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <div className="modal-header">
                <h5 className="modal-title">Edit Project</h5>
                <button
                  className="btn-close"
                  onClick={() => setEditingProject(null)}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleUpdateSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editingProject.title}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          title: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Tools</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editingProject.tools}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          tools: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      value={editingProject.desc}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          desc: e.target.value,
                        })
                      }
                      required
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Project Link</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editingProject.link}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          link: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary w-100">
                    Update Project
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
