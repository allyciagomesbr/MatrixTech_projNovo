
const express = require('express');
const router = express.Router();

const Usuario = require('../model/usuario.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const autenticar = require('../middleware/autenticacao');
const autorizar = require('../middleware/autorizacao');

// Cadastrar usuário
router.post('/cadastrousuario', async (req, res) => {
    try {
        const { email, telefone, nome, senha } = req.body;

        if (!email || !telefone || !nome || !senha) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos.'
            });
        }

        const usuarioExistente = await Usuario.findOne({
            where: { email }
        });

        if (usuarioExistente) {
            return res.status(409).json({
                mensagem: 'Este e-mail já está cadastrado.'
            });
        }

        const senhaCriptografada = await bcrypt.hash(senha, 10);

        await Usuario.create({
            email,
            telefone,
            nome,
            senha: senhaCriptografada
        });

        res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso!'
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao cadastrar usuário.'
        });
    }
});

// Listar usuários sem expor as senhas
router.get('/usuario', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({
            attributes: { exclude: ['senha'] }
        });

        res.json(usuarios);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao listar usuários.'
        });
    }
});


// Login do cliente
router.post('/usuario/login', async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                mensagem: 'Informe o e-mail e a senha.'
            });
        }

        const usuario = await Usuario.findOne({
            where: { email }
        });

        if (!usuario) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha incorretos.'
            });
        }

        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha incorretos.'
            });
        }

    const token = jwt.sign(
    {
        id: usuario.id,
        tipo: 'cliente'
    },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
);

        res.json({
        mensagem: 'Login realizado com sucesso!',
        token,
            usuario: {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            tipo: 'cliente'
             }
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao realizar login.'
        });
    }
});

// ATUALIZAR USUÁRIO
router.put('/usuario/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const usuario = await Usuario.findByPk(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado.'
            });
        }

        const { nome, email, telefone } = req.body;

        await usuario.update({
            nome,
            email,
            telefone
        });

        return res.status(200).json({
            mensagem: 'Usuário atualizado com sucesso!',
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                telefone: usuario.telefone
            }
        });

    } catch (erro) {
        if (erro.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                mensagem: 'Este e-mail já está cadastrado.'
            });
        }

        return res.status(400).json({
            mensagem: 'Erro ao atualizar usuário.'
        });
    }
});

// EXCLUIR USUÁRIO
router.delete('/usuario/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const usuario = await Usuario.findByPk(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado.'
            });
        }

        await usuario.destroy();

        return res.status(200).json({
            mensagem: 'Usuário excluído com sucesso!'
        });

    } catch (erro) {
        if (erro.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(409).json({
                mensagem: 'O usuário possui registros vinculados.'
            });
        }

        return res.status(500).json({
            mensagem: 'Erro ao excluir usuário.'
        });
    }
});

module.exports = router;
