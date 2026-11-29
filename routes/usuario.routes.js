
const express = require('express');
const router = express.Router();

const Usuario = require('../model/usuario.model');

// Cadastrar usuário
router.post('/cadastrousuario', async (req, res) => {
    try {
        const { email, telefone, nome } = req.body;

        await Usuario.create({
            email,
            telefone,
            nome
        });

        res.json({
            mensagem: 'Usuário cadastrado com sucesso!'
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao cadastrar usuário.'
        });
    }
});

// Listar usuários
router.get('/usuario', async (req, res) => {
    try {
        const usuarios = await Usuario.findAll();

        res.json(usuarios);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao listar usuários.'
        });
    }
});

module.exports = router;
