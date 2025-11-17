import type { Request, Response } from "express";
import mongoose from "mongoose";
import { Project, ProjectType } from "../models/project.model";
import { Task } from "../models/task.model"; // Import Task model
import checkRequiredFields from "../validators/checkRequiredFields";

const createProject = async (req: Request, res: Response) => {
  try {
    const { userId, projectName, description } = req.body;

    const missingField = checkRequiredFields(req.body, [
      "userId",
      "projectName",
      "description",
    ]);
    if (missingField) {
      return res.status(400).json({
        success: false,
        message: missingField,
      });
    }

    const newProject: ProjectType = {
      createdBy: userId,
      projectName,
      description,
    };

    const createdProject = await Project.create(newProject);

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      result: createdProject,
    });
  } catch (error: any) {
    console.error("Error creating project:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getProjects = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const createdProjectIds = await Project.find({
      createdBy: userId,
      isDeleted: false,
    }).distinct("_id");

    const assignedProjectIds = await Task.find({
      assignedTo: userId,
      isDeleted: false,
    }).distinct("projectId");

    const projectIds = [
      ...new Set([
        ...createdProjectIds.map((id) => id.toString()),
        ...assignedProjectIds.map((id) => id.toString()),
      ]),
    ];

    const projects = await Project.aggregate([
      {
        $match: {
          _id: {
            $in: projectIds.map((id) => new mongoose.Types.ObjectId(id)),
          },
        },
      },
      {
        $lookup: {
          from: "tasks",
          localField: "_id",
          foreignField: "projectId",
          as: "tasks",
        },
      },
      {
        $addFields: {
          latestTaskDate: { $max: "$tasks.createdAt" },
        },
      },
      { $sort: { latestTaskDate: -1 } },
      {
        $lookup: {
          from: "users",
          localField: "createdBy",
          foreignField: "_id",
          as: "createdBy",
        },
      },
      { $unwind: "$createdBy" },
    ]);

    return res.status(200).json({
      success: true,
      message: "Projects retrieved successfully",
      result: projects,
    });
  } catch (error: any) {
    console.error("Error getting projects:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getProjectById = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const project = await Project.findOne({
      _id: projectId,
      isDeleted: false,
    }).populate("createdBy", "username");

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project retrieved successfully",
      result: project,
    });
  } catch (error: any) {
    console.error("Error getting project by id:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const updateProject = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const { projectName, description } = req.body;

    const updatedProject = await Project.findOneAndUpdate(
      { _id: projectId, isDeleted: false },
      { projectName, description },
      { new: true }
    );

    if (!updatedProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      result: updatedProject,
    });
  } catch (error: any) {
    console.error("Error updating project:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const deleteProject = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;

    const deletedProject = await Project.findOneAndUpdate(
      { _id: projectId, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );

    if (!deletedProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error: any) {
    console.error("Error deleting project:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const ProjectController = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
};

export default ProjectController;
