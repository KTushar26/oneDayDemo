import mongoose from "mongoose";

type TaskType = {
  _id?: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
  assignedTo: mongoose.Types.ObjectId;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

const taskSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Task = mongoose.model<TaskType>("Task", taskSchema);

export { Task, TaskType };
