import express from "express";
import dotenv from "dotenv";
import path from "path";
import cors from "cors";
import dbCon from "./db.js";
import projectsRoutes from "./Routes/projectsRoutes.js";
import { fileURLToPath } from "url";
import Authroute from "./Routes/Authroute.js";

const app = express();
app.use(express.json());
app.use(cors());
app.use('/api/auth', Authroute);

dotenv.config();
dbCon();

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use('/projects', projectsRoutes);



// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
