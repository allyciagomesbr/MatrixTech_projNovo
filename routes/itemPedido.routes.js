
const express = require('express');
const router = express.Router();

const ItemPedido = require('../model/itemPedido.model');
const Pedido = require('../model/pedido.model');
const Roupa = require('../model/roupa.model');
const autenticar = require('../middleware/autenticacao');

// ADICIONAR ITEM AO PEDIDO
router.post('/pedidos/:pedidoId/itens', autenticar, async (req, res) => {
    if (req.usuario.tipo !== 'cliente') {
        return res.status(403).json({
            mensagem: 'Acesso não permitido.'
        });
    }

    try {
        const { pedidoId } = req.params;
        const { roupaId, quantidade } = req.body;

        if (!roupaId || !Number.isInteger(Number(quantidade)) || Number(quantidade) <= 0) {
            return res.status(400).json({
                mensagem: 'Informe a roupa e uma quantidade válida.'
            });
        }

        const pedido = await Pedido.findOne({
            where: {
                id: pedidoId,
                usuarioId: req.usuario.id
            }
        });

        if (!pedido) {
            return res.status(404).json({
                mensagem: 'Pedido não encontrado.'
            });
        }

        if (pedido.status !== 'Pendente') {
            return res.status(400).json({
                mensagem: 'Não é possível adicionar itens a este pedido.'
            });
        }

        const roupa = await Roupa.findByPk(roupaId);

        if (!roupa) {
            return res.status(404).json({
                mensagem: 'Roupa não encontrada.'
            });
        }

        const item = await ItemPedido.create({
            pedidoId,
            roupaId,
            quantidade: Number(quantidade),
            valorUnitario: roupa.valor
        });

        const itens = await ItemPedido.findAll({
            where: { pedidoId }
        });

        const valorTotal = itens.reduce((total, itemAtual) => {
            return total + (itemAtual.quantidade * itemAtual.valorUnitario);
        }, 0);

        await pedido.update({ valorTotal });

        return res.status(201).json({
            mensagem: 'Item adicionado ao pedido com sucesso!',
            item,
            valorTotal
        });

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao adicionar item ao pedido.',
            erro: erro.message
        });
    }
});

// LISTAR ITENS DE UM PEDIDO
router.get('/pedidos/:pedidoId/itens', autenticar, async (req, res) => {
    if (!['cliente', 'admin'].includes(req.usuario.tipo)) {
        return res.status(403).json({
            mensagem: 'Acesso não permitido.'
        });
    }

    try {
        const { pedidoId } = req.params;

        const pedido = await Pedido.findOne({
            where: {
                id: pedidoId,
                ...(req.usuario.tipo === 'cliente' && {
                    usuarioId: req.usuario.id
                })
            }
        });

        if (!pedido) {
            return res.status(404).json({
                mensagem: 'Pedido não encontrado.'
            });
        }

        const itens = await ItemPedido.findAll({
            where: { pedidoId },
            include: [{
                model: Roupa,
                as: 'roupa'
            }]
        });

        return res.status(200).json(itens);

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao listar itens do pedido.',
            erro: erro.message
        });
    }
});

// ATUALIZAR ITEM DO PEDIDO
router.put('/itens-pedido/:id', autenticar, async (req, res) => {
    if (!['cliente', 'admin'].includes(req.usuario.tipo)) {
        return res.status(403).json({
            mensagem: 'Acesso não permitido.'
        });
    }

    try {
        const { id } = req.params;
        const { quantidade } = req.body;

        if (!Number.isInteger(Number(quantidade)) || Number(quantidade) <= 0) {
            return res.status(400).json({
                mensagem: 'Informe uma quantidade válida.'
            });
        }

        const item = await ItemPedido.findOne({
            where: { id },
            include: [{
                model: Pedido,
                as: 'pedido'
            }]
        });

        if (!item) {
            return res.status(404).json({
                mensagem: 'Item não encontrado.'
            });
        }

        if (!item.pedido) {
            return res.status(404).json({
                mensagem: 'Pedido relacionado não encontrado.'
            });
        }

        if (
            req.usuario.tipo === 'cliente' &&
            item.pedido.usuarioId !== req.usuario.id
        ) {
            return res.status(403).json({
                mensagem: 'Você não tem permissão para alterar este item.'
            });
        }

        if (item.pedido.status !== 'Pendente') {
            return res.status(400).json({
                mensagem: 'Não é possível alterar itens deste pedido.'
            });
        }

        await item.update({
            quantidade: Number(quantidade)
        });

        const itens = await ItemPedido.findAll({
            where: { pedidoId: item.pedidoId }
        });

        const valorTotal = itens.reduce((total, itemAtual) => {
            return total + (itemAtual.quantidade * itemAtual.valorUnitario);
        }, 0);

        await item.pedido.update({ valorTotal });

        return res.status(200).json({
            mensagem: 'Item atualizado com sucesso!',
            item,
            valorTotal
        });

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao atualizar item.',
            erro: erro.message
        });
    }
});

// EXCLUIR ITEM DO PEDIDO
router.delete('/itens-pedido/:id', autenticar, async (req, res) => {
    if (!['cliente', 'admin'].includes(req.usuario.tipo)) {
        return res.status(403).json({
            mensagem: 'Acesso não permitido.'
        });
    }

    try {
        const { id } = req.params;

        const item = await ItemPedido.findOne({
            where: { id },
            include: [{
                model: Pedido,
                as: 'pedido'
            }]
        });

        if (!item) {
            return res.status(404).json({
                mensagem: 'Item não encontrado.'
            });
        }

        if (!item.pedido) {
            return res.status(404).json({
                mensagem: 'Pedido relacionado não encontrado.'
            });
        }

        if (
            req.usuario.tipo === 'cliente' &&
            item.pedido.usuarioId !== req.usuario.id
        ) {
            return res.status(403).json({
                mensagem: 'Você não tem permissão para excluir este item.'
            });
        }

        if (item.pedido.status !== 'Pendente') {
            return res.status(400).json({
                mensagem: 'Não é possível excluir itens deste pedido.'
            });
        }

        const pedido = item.pedido;
        const pedidoId = item.pedidoId;

        await item.destroy();

        const itens = await ItemPedido.findAll({
            where: { pedidoId }
        });

        const valorTotal = itens.reduce((total, itemAtual) => {
            return total + (itemAtual.quantidade * itemAtual.valorUnitario);
        }, 0);

        await pedido.update({ valorTotal });

        return res.status(200).json({
            mensagem: 'Item excluído do pedido com sucesso!',
            valorTotal
        });

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao excluir item.',
            erro: erro.message
        });
    }
});

module.exports = router;
