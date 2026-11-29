
const express = require('express');
const router = express.Router();

const Gestao = require('../model/gestao.model');

// Cadastrar gestão
router.post('/gestao/cadastro', async (req, res) => {
    try {
        const { email, telefone, nome, idade } = req.body;

        await Gestao.create({
            email,
            telefone,
            nome,
            idade
        });

        res.json({
            mensagem: 'Cadastro realizado com sucesso!'
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao cadastrar gestão.'
        });
    }
});

// Listar gestão
router.get('/gestao', async (req, res) => {
    try {
        const gestao = await Gestao.findAll();

        res.json(gestao);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao listar gestão.'
        });
    }
});

module.exports = router;
