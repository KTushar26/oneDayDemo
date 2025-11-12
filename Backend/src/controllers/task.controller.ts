import type { Request, Response } from "express";
import { Task, TaskType } from "../models/task.model";
import checkRequiredFields from "../validators/checkRequiredFields";

const createTask = async (req: Request, res: Response) => {
  try {
    const { projectId, assignedTo, title, description } = req.body;

    const missingField = checkRequiredFields(req.body, [
      "projectId",
      "assignedTo",
      "title",
      "description",
    ]);
    if (missingField) {
      return res.status(400).json({
        success: false,
        message: missingField,
      });
    }

    const newTask: TaskType = {
      projectId,
      assignedTo,
      title,
      description,
      status: "pending",
    };

    const createdTask = await Task.create(newTask);

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      result: createdTask,
    });
  } catch (error: any) {
    console.error("Error creating task:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getTasks = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const tasks = await Task.find({ projectId, isDeleted: false })
      .populate('projectId', 'projectName') // Populate project name
      .populate('assignedTo', 'username'); // Populate assigned user's username

    return res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully",
      result: tasks,
    });
  } catch (error: any) {
    console.error("Error getting tasks:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getTasksByUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const tasks = await Task.find({ assignedTo: userId, isDeleted: false })
      .sort({ createdAt: -1 }) // Sort by most recent
      .skip(skip)
      .limit(limit)
      .populate('projectId', 'projectName')
      .populate('assignedTo', 'username');

    const totalTasks = await Task.countDocuments({ assignedTo: userId, isDeleted: false });

    return res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully",
      result: {
        tasks,
        total: totalTasks,
        page,
        pages: Math.ceil(totalTasks / limit),
      },
    });
  } catch (error: any) {
    console.error("Error getting tasks by user:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getTaskById = async (req: Request, res: Response) => {
  try {
    const { taskId } = req.params;
    const task = await Task.findOne({ _id: taskId, isDeleted: false })
      .populate('projectId', 'projectName') // Populate project name
      .populate('assignedTo', 'username'); // Populate assigned user's username

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task retrieved successfully",
      result: task,
    });
  } catch (error: any) {
    console.error("Error getting task by id:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const updateTask = async (req: Request, res: Response) => {
  try {
    const { taskId } = req.params;
    const updateData = req.body;

    const updatedTask = await Task.findOneAndUpdate(
      { _id: taskId, isDeleted: false },
      { $set: updateData },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      result: updatedTask,
    });
  } catch (error: any) {
    console.error("Error updating task:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const updateTaskStatus = async (req: Request, res: Response) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    const updatedTask = await Task.findOneAndUpdate(
      { _id: taskId, isDeleted: false },
      { status },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task status updated successfully",
      result: updatedTask,
    });
  } catch (error: any) {
    console.error("Error updating task status:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const TaskController = {
  createTask,
  getTasks,
  getTasksByUser,
  getTaskById,
  updateTask,
  updateTaskStatus,
};

export default TaskController;