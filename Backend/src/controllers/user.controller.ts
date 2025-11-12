import type { Request, Response } from "express";
import checkRequiredFields from "../validators/checkRequiredFields";
import checkRegexFields from "../validators/checkRegexFields";
import regexRules from "../validators/regex";
import { User, UserType } from "../models/user.model";
import { Task } from "../models/task.model";

interface   IUserController {
  addUser: (req: Request, res: Response) => Promise<any>;
  getAllUsers: (req: Request, res: Response) => Promise<any>;
  getDefaultProject: (req: Request, res: Response) => Promise<any>;
}

const addUser = async (req: Request, res: Response) => {
  try {
    const { username, email, password} = req.body;

    const missingField = checkRequiredFields(req.body, [
      "username",
      "email",
      "password",
    ]);
    if (missingField) {
      return res.status(400).json({
        success: false,
        message: missingField,
        result: [],
      });
    }

    const invalidField = checkRegexFields(req.body, regexRules.user);
    if (invalidField) {
      return res.status(400).json({
        success: false,
        message: invalidField,
        result: [],
      });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email.",
        result: [],
      });
    }

    const newUser: UserType = {
      username,
      email,
      password,
    };

    const createdUser = await User.create(newUser);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
    });
  } catch (error: any) {
    console.error("Error adding user:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      result: [],
    });
  }
};

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find({}, { password: 0 }); 

    return res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: users,
    });
  } catch (error: any) {
    console.error("Error getting users:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      data: [],
    });
  }
};

const getDefaultProject = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    // Find the most recent task for the user
    const recentTask = await Task.findOne({ assignedTo: userId, isDeleted: false })
      .sort({ createdAt: -1 })
      .limit(1);

    if (!recentTask) {
      // If no tasks, we can't determine a default project.
      // The frontend will have to handle this case (e.g., show an empty state).
      return res.status(200).json({
        success: true,
        message: "No recent tasks found for user.",
        result: { projectId: null },
      });
    }

    return res.status(200).json({
      success: true,
      message: "Default project found.",
      result: { projectId: recentTask.projectId },
    });
  } catch (error: any) {
    console.error("Error getting default project:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const UserController: IUserController = {
  addUser,
  getAllUsers,
  getDefaultProject,
};

export default UserController;
