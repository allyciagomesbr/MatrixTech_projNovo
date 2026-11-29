
const express = require('express');
const router = express.Router();
const Roupa = require('../model/roupa.model');

// Listar todas as roupas
router.get('/roupas', async (req, res) => {
    try {
        const roupas = await Roupa.findAll();
        res.json(roupas);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao listar roupas.' });
    }
});

// Cadastrar roupa
router.post('/roupas/cadastrar', async (req, res) => {
    try {
        const roupa = await Roupa.create(req.body);
        res.status(201).json({
            mensagem: 'Roupa cadastrada com sucesso!',
            roupa
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao cadastrar roupa.' });
    }
});

// Buscar uma roupa pelo ID
router.get('/roupas/:id/editar', async (req, res) => {
    try {
        const roupa = await Roupa.findByPk(req.params.id);

        if (!roupa) {
            return res.status(404).json({ mensagem: 'Roupa não encontrada.' });
        }

        res.json(roupa);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao buscar roupa.' });
    }
});

// Atualizar roupa
router.put('/roupas/:id', async (req, res) => {
    try {
        const roupa = await Roupa.findByPk(req.params.id);

        if (!roupa) {
            return res.status(404).json({ mensagem: 'Roupa não encontrada.' });
        }

        await roupa.update(req.body);

        res.json({
            mensagem: 'Roupa atualizada com sucesso!',
            roupa
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao atualizar roupa.' });
    }
});

// Excluir roupa
router.delete('/roupas/:id', async (req, res) => {
    try {
        const roupa = await Roupa.findByPk(req.params.id);

        if (!roupa) {
            return res.status(404).json({ mensagem: 'Roupa não encontrada.' });
        }

        await roupa.destroy();

        res.json({ mensagem: 'Roupa excluída com sucesso!' });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao excluir roupa.' });
    }
});

module.exports = router;
