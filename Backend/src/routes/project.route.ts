import { Router } from "express";
import ProjectController from "../controllers/project.controller";
import authMiddleware from "../middlewares/authMiddleware";

const router = Router();

router.post("/", authMiddleware, ProjectController.createProject);
router.get("/user/:userId", authMiddleware, ProjectController.getProjects);
router.get("/:projectId", authMiddleware, ProjectController.getProjectById);
router.put("/:projectId", authMiddleware, ProjectController.updateProject);
router.patch("/:projectId", authMiddleware, ProjectController.deleteProject);

export default router;
