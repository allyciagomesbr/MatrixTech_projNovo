const express = require('express');
const router = express.Router();

const Pedido = require('../model/pedido.model');
const Usuario = require('../model/usuario.model');
const ItemPedido = require('../model/itemPedido.model');
const autenticar = require('../middleware/autenticacao');
const autorizar = require('../middleware/autorizacao');

// CADASTRANDO PEDIDO
router.post('/pedidos', autenticar, autorizar('cliente'), async (req, res) => {
    try {
      const usuarioId = req.usuario.id;//Ele deve usar o ID identificado pelo token JWT e não do frontend.

        if (!usuarioId) {
            return res.status(400).json({
                mensagem: 'O ID do usuário é obrigatório.'
            });
        }

        const usuario = await Usuario.findByPk(usuarioId);

        if (!usuario) {
             return res.status(404).json({
             mensagem: 'Usuário não encontrado.'
        });
        }

        const pedido = await Pedido.create({
            usuarioId
        });

        return res.status(201).json({
            mensagem: 'Pedido cadastrado com sucesso!',
            pedido
        });

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao cadastrar pedido.',
            erro: erro.message
        });
    }
});

//LISTANDO PEDIDOS CADASTRADOS

router.get('/pedidos', autenticar, async (req, res) => {
        if (!['cliente', 'admin'].includes(req.usuario.tipo)) {
        return res.status(403).json({
            mensagem: 'Acesso não permitido.'
        });
    }
    try {
        const pedidos = await Pedido.findAll({
    where: req.usuario.tipo === 'admin'
        ? {}
        : { usuarioId: req.usuario.id },

    include: [{
        model: Usuario,
        as: 'usuario',
        attributes: ['id', 'nome', 'email']
    }]
});

        return res.status(200).json(pedidos);

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao listar pedidos.',
            erro: erro.message
        });
    }
});

// BUSCANDO PEDIDO POR ID
router.get('/pedidos/:id', autenticar, async (req, res) => {
        if (!['cliente', 'admin'].includes(req.usuario.tipo)) {
        return res.status(403).json({
            mensagem: 'Acesso não permitido.'
        });
    }
    try {
        const { id } = req.params;

      const pedido = await Pedido.findOne({
    where: {
        id,
        ...(req.usuario.tipo === 'cliente' && {
            usuarioId: req.usuario.id
        })
    },
    include: [{
        model: Usuario,
        as: 'usuario',
        attributes: ['id', 'nome', 'email']
    }]
});

        if (!pedido) {
            return res.status(404).json({
                mensagem: 'Pedido não encontrado.'
            });
        }

        return res.status(200).json(pedido);

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao buscar pedido.',
            erro: erro.message
        });
    }
});

//ATUALIZAR PEDIDO
router.put('/pedidos/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;


        const statusPermitidos = [
            'Pendente',
            'Processando',
            'Enviado',
            'Entregue',
            'Cancelado'
];

   if (!status || !statusPermitidos.includes(status)) {
     return res.status(400).json({
        mensagem: 'Status do pedido inválido.'
    });
}

        const pedido = await Pedido.findByPk(id);

        if (!pedido) {
            return res.status(404).json({
                mensagem: 'Pedido não encontrado.'
            });
        }

        await pedido.update({
        status
    });

        return res.status(200).json({
            mensagem: 'Pedido atualizado com sucesso!',
            pedido
        });

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao atualizar pedido.',
            erro: erro.message
        });
    }
});

//EXCLUIR PEDIDO
router.delete('/pedidos/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const { id } = req.params;

        const pedido = await Pedido.findByPk(id);

        if (!pedido) {
            return res.status(404).json({
                mensagem: 'Pedido não encontrado.'
            });
        }

        await ItemPedido.destroy({
            where: { pedidoId: id }
        });

    await pedido.destroy();

    return res.status(200).json({
    mensagem: 'Pedido excluído com sucesso!'
});

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao excluir pedido.',
            erro: erro.message
        });
    }
});

module.exports = router;