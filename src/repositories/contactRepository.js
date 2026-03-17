const db = require('../database/db');

const getAll = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM contatos', (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
};

const getById = (id) => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM contatos WHERE id = ?', [id], (err, results) => {
            if (err) reject(err);
            else resolve(results[0]);
        });
    });
};

const create = ({ nome, email, telefone }) => {
    return new Promise((resolve, reject) => {
        db.query('INSERT INTO contatos (nome, email, telefone) VALUES (?, ?, ?)', [nome, email, telefone], async (err, result) => {
            if (err) reject(err);
            else resolve(await getById(result.insertId));
        });
    });
};

const update = (id, { nome, email, telefone }) => {
    return new Promise((resolve, reject) => {
        db.query('UPDATE contatos SET nome = ?, email = ?, telefone = ? WHERE id = ?', [nome, email, telefone, id], async (err) => {
            if (err) reject(err);
            else resolve(await getById(id));
        });
    });
};

const remove = (id) => {
    return new Promise((resolve, reject) => {
        db.query('DELETE FROM contatos WHERE id = ?', [id], (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
};

module.exports = { getAll, getById, create, update, remove };