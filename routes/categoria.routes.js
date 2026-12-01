const express = require('express');

const router = express.Router();
const Categoria = require('../model/categoria.model');
const autenticar = require('../middleware/autenticacao');
const autorizar = require('../middleware/autorizacao');

// Cadastrar categoria
router.post('/', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const { nome, tipo } = req.body;
        const categoria = await Categoria.create({ nome, tipo });
        res.status(201).json(categoria);
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

// Listar todas as categorias
router.get('/', async (req, res) => {
    try {
        const categorias = await Categoria.findAll();
        res.json(categorias);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

// Buscar categoria pelo ID
router.get('/:id', async (req, res) => {
    try {
        const categoria = await Categoria.findByPk(req.params.id);

        if (!categoria) {
            return res.status(404).json({
                mensagem: 'Categoria não encontrada'
            });
        }

        res.json(categoria);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

// Atualizar categoria
router.put('/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const categoria = await Categoria.findByPk(req.params.id);

        if (!categoria) {
            return res.status(404).json({
                mensagem: 'Categoria não encontrada'
            });
        }

        const { nome, tipo } = req.body;
        await categoria.update({ nome, tipo });

        res.json(categoria);
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

// Excluir categoria
router.delete('/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const categoria = await Categoria.findByPk(req.params.id);

        if (!categoria) {
            return res.status(404).json({
                mensagem: 'Categoria não encontrada'
            });
        }

        await categoria.destroy();

        res.json({
            mensagem: 'Categoria excluída com sucesso!'
        });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

module.exports = router;