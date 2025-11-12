import express from "express";
import UserController from "../controllers/user.controller";
import authMiddleware from "../middlewares/authMiddleware";

const router = express.Router();

router.post("/register", UserController.addUser);
router.get("/users", authMiddleware, UserController.getAllUsers);
router.get("/:userId/default-project", authMiddleware, UserController.getDefaultProject);

export default router;
