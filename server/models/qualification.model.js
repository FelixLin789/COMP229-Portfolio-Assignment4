// qualification.model.js — Mongoose schema/model for the "qualifications" collection.
import mongoose from "mongoose";

const QualificationSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            trim: true,
            required: "Qualification title is required",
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

// "Qualification" → MongoDB collection "qualifications"
export default mongoose.model("Qualification", QualificationSchema);