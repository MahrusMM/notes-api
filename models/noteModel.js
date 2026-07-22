const pool = require("../config/db");

async function getAllNotes() {
    const result = await pool.query("SELECT * FROM notes");
    return result.rows;
}

async function getNoteById(id) {
    const result = await pool.query(
        "SELECT * FROM notes WHERE id = $1",
        [id]
    );

    return result.rows[0];
}

async function createNote(title, content) {
    const result = await pool.query(
        "INSERT INTO notes(title, content) VALUES($1, $2) RETURNING *",
        [title, content]
    );

    return result.rows[0];
}

async function updateNote(id, title, content) {
    const result = await pool.query(
        `UPDATE notes
         SET title = $1,
             content = $2
         WHERE id = $3
         RETURNING *`,
        [title, content, id]
    );

    return result.rows[0];
}

async function deleteNote(id) {
    const result = await pool.query(
        "DELETE FROM notes WHERE id = $1 RETURNING *",
        [id]
    );

    return result.rows[0];
}

module.exports = {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
};