const repo = require('../repositories/contactRepository');

const getAll = async (req, res) => {
    const contatos = await repo.getAll();
    res.json(contatos);
};

const getById = async (req, res) => {
    const contato = await repo.getById(req.params.id);
    if (!contato) return res.status(404).json({ error: 'Contato não encontrado' });
    res.json(contato);
};

const create = async (req, res) => {
    const { nome, email, telefone } = req.body;
    if (!nome) return res.status(400).json({ error: 'Nome é obrigatório' });
    if (!email && !telefone) return res.status(400).json({ error: 'Informe email ou telefone' });
    const contato = await repo.create({ nome, email, telefone });
    res.status(201).json(contato);
};

const update = async (req, res) => {
    const contato = await repo.getById(req.params.id);
    if (!contato) return res.status(404).json({ error: 'Contato não encontrado' });
    const atualizado = await repo.update(req.params.id, req.body);
    res.json(atualizado);
};

const remove = async (req, res) => {
    const contato = await repo.getById(req.params.id);
    if (!contato) return res.status(404).json({ error: 'Contato não encontrado' });
    await repo.remove(req.params.id);
    res.status(204).send();
};

module.exports = { getAll, getById, create, update, remove };