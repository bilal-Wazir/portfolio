const mongoose = require("mongoose");

// Project Schema
const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    tools: { type: String, required: true },
    desc: { type: String, required: true },
    img: { type: String }, // image filename
    link: { type: String },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

// Export the model
const Project = mongoose.model("Project", projectSchema);
module.exports = Project;
