const noteModel = require("../models/noteModel");

async function getNotes(req, res) {
    try {
        const notes = await noteModel.getAllnotes();
        res.status(200).json(notes);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
}

async function getNote(req, res) {
    try {

        const note = await noteModel.getNoteById(req.params.id);

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json(note);

    } catch (err) {

        res.status(500).json({
            message: "Server Error"
        });

    }
}

async function createNote(req, res) {

    try {

        const { title, content } = req.body;

        const note = await noteModel.createNote(title, content);

        res.status(201).json(note);

    } catch (err) {

        res.status(500).json({
            message: "Server Error"
        });

    }

}

async function updateNote(req, res) {

    try {

        const { title, content } = req.body;

        const note = await noteModel.updateNote(
            req.params.id,
            title,
            content
        );

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json(note);

    } catch (err) {

        res.status(500).json({
            message: "Server Error"
        });

    }

}

async function deleteNote(req, res) {

    try {

        const note = await noteModel.deleteNote(req.params.id);

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted"
        });

    } catch (err) {

        res.status(500).json({
            message: "Server Error"
        });

    }

}


module.exports = { 
    getNotes,
    getNote,
    createNote,
    updateNote,
    deleteNote
};

