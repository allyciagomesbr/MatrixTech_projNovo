
const express = require('express');
const router = express.Router();

const Gestao = require('../model/gestao.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const autenticar = require('../middleware/autenticacao');
const autorizar = require('../middleware/autorizacao');

// CADASTRAR ADMINISTRADOR
// Somente um administrador autenticado pode cadastrar outro.
router.post(
    '/gestao/cadastro',
    autenticar,
    autorizar('admin'),
    async (req, res) => {
        try {
            const {
                email,
                telefone,
                nome,
                idade,
                credencial,
                senha
            } = req.body;

            if (!email || !telefone || !nome || !idade || !credencial || !senha) {
                return res.status(400).json({
                    mensagem: 'Preencha todos os campos.'
                });
            }

            if (!Number.isInteger(Number(idade)) || Number(idade) <= 0) {
                return res.status(400).json({
                    mensagem: 'Informe uma idade válida.'
                });
            }

            if (senha.length < 8) {
                return res.status(400).json({
                    mensagem: 'A senha deve ter pelo menos 8 caracteres.'
                });
            }

            const existente = await Gestao.findOne({
                where: { credencial }
            });

            if (existente) {
                return res.status(409).json({
                    mensagem: 'Esta credencial já está cadastrada.'
                });
            }

            const senhaCriptografada = await bcrypt.hash(senha, 10);

            const administrador = await Gestao.create({
                email,
                telefone,
                nome,
                idade: Number(idade),
                credencial,
                senha: senhaCriptografada
            });

            return res.status(201).json({
                mensagem: 'Administrador cadastrado com sucesso!',
                administrador: {
                    id: administrador.id,
                    nome: administrador.nome,
                    credencial: administrador.credencial
                }
            });

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao cadastrar administrador.'
            });
        }
    }
);


// LOGIN DO ADMINISTRADOR
router.post('/gestao/login', async (req, res) => {
    try {
        const { credencial, senha } = req.body;

        if (!credencial || !senha) {
            return res.status(400).json({
                mensagem: 'Informe a credencial e a senha.'
            });
        }

        const administrador = await Gestao.findOne({
            where: { credencial }
        });

        if (!administrador) {
            return res.status(401).json({
                mensagem: 'Credencial ou senha incorretas.'
            });
        }

        const senhaCorreta = await bcrypt.compare(
            senha,
            administrador.senha
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                mensagem: 'Credencial ou senha incorretas.'
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                mensagem: 'Configuração de autenticação indisponível.'
            });
        }

        const token = jwt.sign(
            {
                id: administrador.id,
                tipo: 'admin'
            },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        return res.status(200).json({
            mensagem: 'Login realizado com sucesso!',
            token,
            administrador: {
                id: administrador.id,
                nome: administrador.nome,
                credencial: administrador.credencial
            }
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: 'Erro ao realizar login.'
        });
    }
});


// LISTAR ADMINISTRADORES SEM MOSTRAR SENHAS
router.get(
    '/gestao',
    autenticar,
    autorizar('admin'),
    async (req, res) => {
        try {
            const gestao = await Gestao.findAll({
                attributes: {
                    exclude: ['senha']
                }
            });

            return res.status(200).json(gestao);

        } catch (erro) {
            console.error(erro);

            return res.status(500).json({
                mensagem: 'Erro ao listar gestão.'
            });
        }
    }
);

// ATUALIZAR ADMINISTRADOR
router.put('/gestao/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const administrador = await Gestao.findByPk(req.params.id);

        if (!administrador) {
            return res.status(404).json({
                mensagem: 'Administrador não encontrado.'
            });
        }

        const { nome, email, telefone, idade, credencial } = req.body;

        if (idade !== undefined &&
            (!Number.isInteger(Number(idade)) || Number(idade) <= 0)) {
            return res.status(400).json({
                mensagem: 'Informe uma idade válida.'
            });
        }

        await administrador.update({
            nome,
            email,
            telefone,
            idade,
            credencial
        });

        return res.status(200).json({
            mensagem: 'Administrador atualizado com sucesso!',
            administrador: {
                id: administrador.id,
                nome: administrador.nome,
                email: administrador.email,
                telefone: administrador.telefone,
                idade: administrador.idade,
                credencial: administrador.credencial
            }
        });

    } catch (erro) {
        if (erro.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                mensagem: 'Esta credencial já está cadastrada.'
            });
        }

        return res.status(400).json({
            mensagem: 'Erro ao atualizar administrador.'
        });
    }
});

// EXCLUIR ADMINISTRADOR
router.delete('/gestao/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        if (Number(req.params.id) === Number(req.usuario.id)) {
            return res.status(403).json({
                mensagem: 'Você não pode excluir sua própria conta.'
            });
        }

        const administrador = await Gestao.findByPk(req.params.id);

        if (!administrador) {
            return res.status(404).json({
                mensagem: 'Administrador não encontrado.'
            });
        }

        await administrador.destroy();

        return res.status(200).json({
            mensagem: 'Administrador excluído com sucesso!'
        });

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao excluir administrador.'
        });
    }
});

module.exports = router;
