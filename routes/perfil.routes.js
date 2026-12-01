const express = require('express');

const router = express.Router();
const Perfil = require('../model/perfil.model');
const Usuario = require('../model/usuario.model');
const autenticar = require('../middleware/autenticacao');
const autorizar = require('../middleware/autorizacao');


// Cadastrar perfil
router.post('/', autenticar, autorizar('cliente'), async (req, res) => {
    try {
      const {
        endereco,
        cidade,
        estado,
        dataNascimento
    } = req.body;

const usuarioId = req.usuario.id;

        const usuario = await Usuario.findByPk(usuarioId);

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado'
            });
        }

        const existente = await Perfil.findOne({
            where: { usuarioId }
        });

        if (existente) {
            return res.status(409).json({
                mensagem: 'Usuário já possui um perfil'
            });
        }

        const perfil = await Perfil.create({
            usuarioId,
            endereco,
            cidade,
            estado,
            dataNascimento
        });

        res.status(201).json(perfil);

    } catch (erro) {
        if (erro.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                mensagem: 'Usuário já possui um perfil'
            });
        }

        res.status(400).json({
            mensagem: 'Não foi possível cadastrar o perfil'
        });
    }
});

// Listar perfis
router.get('/', autenticar, async (req, res) => {
    try {
        const perfis = await Perfil.findAll({
        where: req.usuario.tipo === 'admin'
        ? {}
        : { usuarioId: req.usuario.id }//Administradores visualizam todos os perfis e Clientes visualizam somente o próprio perfil..

});
        res.json(perfis);
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao consultar perfis'
        });
    }
});

// Buscar perfil pelo ID
router.get('/:id', autenticar, async (req, res) => {
    try {
        const perfil = await Perfil.findOne({
        where: {
        id: req.params.id,
        ...(req.usuario.tipo === 'cliente' && {
            usuarioId: req.usuario.id
        })
    }
});

        if (!perfil) {
            return res.status(404).json({
                mensagem: 'Perfil não encontrado'
            });
        }

        res.json(perfil);
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao consultar perfil'
        });
    }
});

// Atualizar perfil
router.put('/:id', autenticar, async (req, res) => {
    if (!['cliente', 'admin'].includes(req.usuario.tipo)) {
        return res.status(403).json({
            mensagem: 'Acesso não permitido.'
        });
    }
    try {
        const perfil = await Perfil.findOne({
        where: {
        id: req.params.id,
        ...(req.usuario.tipo === 'cliente' && {
            usuarioId: req.usuario.id
        })
    }
});

        if (!perfil) {
            return res.status(404).json({
                mensagem: 'Perfil não encontrado'
            });
        }

        const {
            endereco,
            cidade,
            estado,
            dataNascimento
        } = req.body;

        await perfil.update({
            endereco,
            cidade,
            estado,
            dataNascimento
        });

        res.json(perfil);

    } catch (erro) {
        res.status(400).json({
            mensagem: 'Erro ao atualizar perfil'
        });
    }
});

// Excluir perfil
router.delete('/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const perfil = await Perfil.findByPk(req.params.id);

        if (!perfil) {
            return res.status(404).json({
                mensagem: 'Perfil não encontrado'
            });
        }

        await perfil.destroy();

        res.json({
            mensagem: 'Perfil excluído com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao excluir perfil'
        });
    }
});

module.exports = router;