// project.model.js — Mongoose schema/model for the "projects" collection.
import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            trim: true,
            required: "Project title is required",
        },
        firstname: {
            type: String,
            trim: true,
            required: "First name is required",
        },
        lastname: {
            type: String,
            trim: true,
            required: "Last name is required",
        },
        email: {
            type: String,
            trim: true,
            match: [/.+\@.+\..+/, "Please fill a valid email address"],
            required: "Email is required",
        },
        completion: {
            type: Date,
        },
        description: {
            type: String,
            trim: true,
        },
    },
    { timestamps: true } // adds createdAt and updatedAt automatically
);

// "Project" → MongoDB collection "projects"
export default mongoose.model("Project", ProjectSchema);