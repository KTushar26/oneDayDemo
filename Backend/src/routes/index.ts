import express from "express";
import registerRoutes from "./user.route";
import loginRoutes from "./login.route";
import projectRoutes from "./project.route";
import taskRoutes from "./task.route";


const router = express.Router();

router.use(registerRoutes);
router.use(loginRoutes);
router.use("/project", projectRoutes);
router.use("/task", taskRoutes);

export default router;
