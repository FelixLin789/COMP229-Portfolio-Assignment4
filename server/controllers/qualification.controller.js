//qualification.controller.js -- defines the controller functions for handling qualification-related requests.
import Qualification from "../models/qualification.model.js";
import extend from "lodash/extend.js";
import errorHandler from "../helpers/dbErrorHandler.js";


const create = async (req, res) => {
    try {
        const qualification = new Qualification(req.body);
        await qualification.save();
        return res.status(201).json(qualification);
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};


const list = async (req, res) => {
    try {
        const qualifications = await Qualification.find();
        return res.json(qualifications);
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};



const qualificationByID = async (req, res, next, id) => {
    try {
        const qualification = await Qualification.findById(id);
        if (!qualification) {
            return res.status(400).json({ error: "Could not retrieve qualification" });
        }
        req.qualification = qualification;
        next();
    } catch (err) {
        return res.status(500).json({ error: errorHandler.getErrorMessage(err) });
    }
};


const read = (req, res) => {
    return res.json(req.qualification);
}


const update = async (req, res) => {
    try {
        const qualification = extend(req.qualification, req.body);
        await qualification.save();
        return res.json(qualification);
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};


const remove = async (req, res) => {
    try {
        await req.qualification.deleteOne();
        return res.json({ message: "Qualification deleted", qualification: req.qualification });
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};


const removeAll = async (req, res) => {
    try {
        await Qualification.deleteMany();
        return res.json({ message: "All qualifications deleted" });
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};


export default { create, list, qualificationByID, read, update, remove, removeAll };