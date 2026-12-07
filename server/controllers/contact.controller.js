// contact.controller.js — CRUD logic for the contacts API.
import Contact from "../models/contact.model.js";
import extend from "lodash/extend.js";
import errorHandler from "../helpers/dbErrorHandler.js";

// POST /api/contacts — add a new contact
const create = async (req, res) => {
    try {
        const contact = new Contact(req.body);
        await contact.save();
        return res.status(201).json(contact);
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};

// GET /api/contacts — get all contacts
const list = async (req, res) => {
    try {
        const contacts = await Contact.find();
        return res.json(contacts);
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};

// Runs automatically for every route that contains :contactId.
// It finds the contact once and stores it in req.contact for the next function.
const contactByID = async (req, res, next, id) => {
    try {
        const contact = await Contact.findById(id);
        if (!contact) {
            return res.status(404).json({ error: "Contact not found" });
        }
        req.contact = contact;
        next(); // continue to read / update / remove
    } catch (err) {
        return res.status(400).json({ error: "Could not retrieve contact" });
    }
};

// GET /api/contacts/:contactId — get one contact
const read = (req, res) => {
    return res.json(req.contact);
};

// PUT /api/contacts/:contactId — update one contact
const update = async (req, res) => {
    try {
        const contact = extend(req.contact, req.body); // copy the new values onto the found contact
        await contact.save();
        return res.json(contact);
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};

// DELETE /api/contacts/:contactId — remove one contact
const remove = async (req, res) => {
    try {
        await req.contact.deleteOne();
        return res.json({ message: "Contact deleted", contact: req.contact });
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};

// DELETE /api/contacts — remove all contacts
const removeAll = async (req, res) => {
    try {
        const result = await Contact.deleteMany({});
        return res.json({ message: `${result.deletedCount} contact(s) deleted` });
    } catch (err) {
        return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
    }
};

export default { create, list, contactByID, read, update, remove, removeAll };