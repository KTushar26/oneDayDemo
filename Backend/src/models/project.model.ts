import mongoose from "mongoose";

type ProjectType = {
  _id?: mongoose.Types.ObjectId;
  createdBy: mongoose.Types.ObjectId;
  projectName: string;
  description: string;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

const projectSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    projectName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Project = mongoose.model<ProjectType>("Project", projectSchema);

export { Project, ProjectType };
