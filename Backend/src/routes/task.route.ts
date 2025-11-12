import { Router } from "express";
import TaskController from "../controllers/task.controller";
import authMiddleware from "../middlewares/authMiddleware";

const router = Router();

router.post("/", authMiddleware, TaskController.createTask);
router.get("/user/:userId", authMiddleware, TaskController.getTasksByUser); // New route for tasks by user
router.get("/project/:projectId", authMiddleware, TaskController.getTasks);
router.get("/:taskId", authMiddleware, TaskController.getTaskById);
router.patch("/:taskId", authMiddleware, TaskController.updateTask);
router.patch("/:taskId/status", authMiddleware, TaskController.updateTaskStatus);

export default router;
