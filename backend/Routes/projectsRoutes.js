const express = require("express");
const router = express.Router();
const upload = require("../Middlewares/multer");
const Project = require("../Models/projectSchema");

// ✅ POST - Add new project
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { title, tools, desc, link } = req.body;
    const img = req.file ? req.file.filename : null;

    const newProject = new Project({ title, tools, desc, link, img });
    await newProject.save();

    res.status(201).json({ message: "Project added successfully", project: newProject });
  } catch (err) {
    console.error("Error adding project:", err);
    res.status(500).json({ message: "Error adding project" });
  }
});

// ✅ GET - Fetch all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    console.error("Error fetching projects:", err);
    res.status(500).json({ message: "Error fetching projects" });
  }
});

// ✅ PUT - Update project by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedProject) return res.status(404).json({ message: "Project not found" });

    res.json({ message: "Project updated successfully", project: updatedProject });
  } catch (err) {
    console.error("Error updating project:", err);
    res.status(500).json({ message: "Error updating project" });
  }
});

// ✅ DELETE - Remove project by ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Project not found" });

    res.json({ message: "Project deleted successfully" });
  } catch (err) {
    console.error("Error deleting project:", err);
    res.status(500).json({ message: "Error deleting project" });
  }
});

module.exports = router;
