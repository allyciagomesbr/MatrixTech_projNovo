
const express = require('express');
const router = express.Router();

const Carrinho = require('../model/carrinho.model');
const Roupa = require('../model/roupa.model');

// Adicionar roupa ao carrinho
router.post('/carrinho/adicionar', async (req, res) => {
    try {
        const { roupaId } = req.body;

        const roupa = await Roupa.findByPk(roupaId);

        if (!roupa) {
            return res.status(404).json({
                mensagem: 'Roupa não encontrada.'
            });
        }

        let item = await Carrinho.findOne({
            where: { roupaId }
        });

        if (item) {
            item.quantidade += 1;
            await item.save();
        } else {
            item = await Carrinho.create({
                roupaId,
                quantidade: 1
            });
        }

        res.status(201).json({
            mensagem: 'Roupa adicionada ao carrinho!',
            item
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao adicionar roupa ao carrinho.'
        });
    }
});

// Listar carrinho
router.get('/carrinho', async (req, res) => {
    try {
        const itens = await Carrinho.findAll();

        let subtotal = 0;
        const carrinhoRoupas = [];

        for (const item of itens) {
            const roupa = await Roupa.findByPk(item.roupaId);

            if (roupa) {
                const total = roupa.valor * item.quantidade;
                subtotal += total;

                carrinhoRoupas.push({
                    id: item.id,
                    roupaId: item.roupaId,
                    peca: roupa.peca,
                    tecido: roupa.tecido,
                    valor: roupa.valor,
                    imagem: roupa.imagem,
                    quantidade: item.quantidade,
                    total
                });
            }
        }

        res.json({
            carrinhoRoupas,
            subtotal
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao listar carrinho.'
        });
    }
});

// Remover uma unidade ou excluir item
router.delete('/carrinho/:id', async (req, res) => {
    try {
        const item = await Carrinho.findByPk(req.params.id);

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

        res.json({
            mensagem: 'Carrinho atualizado com sucesso!'
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao remover item do carrinho.'
        });
    }
});

module.exports = router;
