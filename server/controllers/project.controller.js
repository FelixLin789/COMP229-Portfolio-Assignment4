// project.controller.js -- defines the controller functions for handling project-related requests.
import Project from "../models/project.model.js";
import extend from "lodash/extend.js";
import errorHandler from "../helpers/dbErrorHandler.js";


const create = async (req, res) => {
    try {
        const project = new Project(req.body);
        await project.save();
        return res.status(201).json(project);
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};


const list = async (req, res) => {
    try {
        const projects = await Project.find();
        return res.json(projects);
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};


const projectByID = async (req, res, next, id) => {
    try {
        const project = await Project.findById(id);
        if (!project) {
            return res.status(400).json({ error: "Could not retrieve project" });
        }
        req.project = project;
        next();
    } catch (err) {
        return res.status(500).json({ error: errorHandler.getErrorMessage(err) });
    }
};


const read = (req, res) => {
    return res.json(req.project);
}


const update = async (req, res) => {
    try {
        const project = extend(req.project, req.body);
        await project.save();
        return res.json(project);
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};


const remove = async (req, res) => {
    try {
        await req.project.deleteOne();
        return res.json({ message: "Project deleted successfully" });
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};


const removeAll = async (req, res) => {
    try {
        await Project.deleteMany();
        return res.json({ message: "All projects deleted successfully" });
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};

export default { create, list, projectByID, read, update, remove, removeAll };