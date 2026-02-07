import React, { useState } from "react";
import axios from "axios";

function AddProject() {
  const [formData, setFormData] = useState({
    title: "",
    tools: "",
    desc: "",
    link: "",
    image: null,
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value, // for file input
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("tools", formData.tools);
      data.append("desc", formData.desc);
      data.append("link", formData.link);
      data.append("image", formData.image);

      const res = await axios.post("http://localhost:5000/projects", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(res.data.message);

      // Clear the form after submission
      setFormData({
        title: "",
        tools: "",
        desc: "",
        link: "",
        image: null,
      });
    } catch (err) {
      console.error(err);
      alert("Error adding project");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h3 className="text-center mb-4">Add New Project</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-3"
          name="title"
          placeholder="Project Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          className="form-control mb-3"
          name="tools"
          placeholder="Tools Used (e.g. React, Node)"
          value={formData.tools}
          onChange={handleChange}
          required
        />
        <textarea
          className="form-control mb-3"
          name="desc"
          placeholder="Project Description"
          value={formData.desc}
          onChange={handleChange}
          rows={4}
          required
        ></textarea>
        <input
          type="text"
          className="form-control mb-3"
          name="link"
          placeholder="Project Link (GitHub or live site)"
          value={formData.link}
          onChange={handleChange}
        />
        <input
          type="file"
          className="form-control mb-3"
          name="image"
          onChange={handleChange}
          accept="image/*"
          required
        />
        <button type="submit" className="btn btn-primary w-100">
          Add Project
        </button>
      </form>
    </div>
  );
}

export default AddProject;
