
const express = require('express');
const router = express.Router();

const sequelize = require('../config/bd');

const Carrinho = require('../model/carrinho.model');
const Roupa = require('../model/roupa.model');
const Pedido = require('../model/pedido.model');
const ItemPedido = require('../model/itemPedido.model');

const autenticar = require('../middleware/autenticacao');
const autorizar = require('../middleware/autorizacao');

// ADICIONAR ROUPA AO CARRINHO
router.post('/carrinho/adicionar', autenticar, autorizar('cliente'), async (req, res) => {
    try {
        const { roupaId } = req.body;
        const usuarioId = req.usuario.id;

        const roupa = await Roupa.findByPk(roupaId);

        if (!roupa) {
            return res.status(404).json({
                mensagem: 'Roupa não encontrada.'
            });
        }

        if (roupa.estoque <= 0) {
            return res.status(400).json({
            mensagem: 'Essa roupa está sem estoque.'
    });
}

        let item = await Carrinho.findOne({
            where: { roupaId, usuarioId }
        });

        if (item) {

    if (item.quantidade >= roupa.estoque) {
        return res.status(400).json({
            mensagem: 'Não há unidades suficientes dessa roupa no estoque.'
        });
    }

    item.quantidade += 1;
    await item.save();

} else {

    item = await Carrinho.create({
        roupaId,
        quantidade: 1,
        usuarioId
    });

}

        return res.status(201).json({
            mensagem: 'Roupa adicionada ao carrinho!',
            item
        });

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            mensagem: 'Erro ao adicionar roupa ao carrinho.',
            erro: erro.message
        });
    }
});


// VISUALIZAR CARRINHO
router.get('/carrinho', autenticar, autorizar('cliente'), async (req, res) => {
    try {
        const usuarioId = req.usuario.id;

        const itens = await Carrinho.findAll({
            where: { usuarioId }
        });

        let subtotal = 0;
        const carrinhoRoupas = [];

        for (const item of itens) {
            const roupa = await Roupa.findByPk(item.roupaId);

            if (roupa) {
                const total = Number(roupa.valor) * item.quantidade;

                subtotal += total;

                carrinhoRoupas.push({
                    id: item.id,
                    roupaId: roupa.id,
                    peca: roupa.peca,
                    tecido: roupa.tecido,
                    valor: roupa.valor,
                    imagem: roupa.imagem,
                    quantidade: item.quantidade,
                    total
                });
            }
        }

        return res.status(200).json({
            carrinhoRoupas,
            subtotal
        });

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            mensagem: 'Erro ao buscar carrinho.',
            erro: erro.message
        });
    }
});


// REMOVER UMA UNIDADE DO CARRINHO
router.delete('/carrinho/:id', autenticar, autorizar('cliente'), async (req, res) => {
    try {
        const { id } = req.params;
        const usuarioId = req.usuario.id;

        const item = await Carrinho.findOne({
            where: { id, usuarioId }
        });

        if (!item) {
            return res.status(404).json({
                mensagem: 'Item não encontrado no carrinho.'
            });
        }

        if (item.quantidade > 1) {
            item.quantidade -= 1;
            await item.save();
        } else {
            await item.destroy();
        }

        return res.status(200).json({
            mensagem: 'Carrinho atualizado com sucesso!'
        });

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            mensagem: 'Erro ao remover item do carrinho.',
            erro: erro.message
        });
    }
});


// FINALIZAR COMPRA

// FINALIZAR COMPRA
router.post('/carrinho/finalizar', autenticar, autorizar('cliente'), async (req, res) => {
    let transacao;

    try {
        transacao = await sequelize.transaction();

        const usuarioId = req.usuario.id;

        const itens = await Carrinho.findAll({
            where: { usuarioId },
            transaction: transacao
        });

        if (itens.length === 0) {
            await transacao.rollback();
            transacao = null;

            return res.status(400).json({
                mensagem: 'Seu carrinho está vazio.'
            });
        }

        const pedido = await Pedido.create({
            usuarioId,
            valorTotal: 0
        }, { transaction: transacao });

        let valorTotal = 0;

        for (const item of itens) {
            const roupa = await Roupa.findByPk(item.roupaId, {
                transaction: transacao,
                lock: transacao.LOCK.UPDATE
            });

            if (!roupa) {
                throw new Error(`A roupa de ID ${item.roupaId} não foi encontrada.`);
            }

            if (roupa.estoque < item.quantidade) {
                throw new Error(
                    `Estoque insuficiente para ${roupa.peca}. Disponível: ${roupa.estoque}.`
                );
            }

            await ItemPedido.create({
                pedidoId: pedido.id,
                roupaId: roupa.id,
                quantidade: item.quantidade,
                valorUnitario: roupa.valor
            }, { transaction: transacao });

            roupa.estoque -= item.quantidade;

            await roupa.save({
                transaction: transacao
            });

            valorTotal += Number(roupa.valor) * item.quantidade;
        }

        await pedido.update({
            valorTotal
        }, { transaction: transacao });

        await Carrinho.destroy({
            where: { usuarioId },
            transaction: transacao
        });

        await transacao.commit();
        transacao = null;

        return res.status(201).json({
            mensagem: 'Compra finalizada com sucesso!',
            pedido
        });

    } catch (erro) {
        if (transacao && !transacao.finished) {
            await transacao.rollback();
        }

        console.error(erro);

        return res.status(400).json({
            mensagem: erro.message || 'Erro ao finalizar compra.'
        });
    }
});


module.exports = router;
