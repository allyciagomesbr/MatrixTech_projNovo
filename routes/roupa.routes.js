
const express = require('express');
const router = express.Router();

const Roupa = require('../model/roupa.model');

const autenticar = require('../middleware/autenticacao');
const autorizar = require('../middleware/autorizacao');

// LISTAR TODAS AS ROUPAS
router.get('/roupas', async (req, res) => {
    try {
        const roupas = await Roupa.findAll();

        return res.status(200).json(roupas);

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: 'Erro ao listar roupas.'
        });
    }
});


// CADASTRAR ROUPA
router.post('/roupas/cadastrar', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const {
            peca,
            tecido,
            tamanho,
            cor,
            valor,
            estoque,
            descricao,
            imagem,
            categoriaId
        } = req.body;

        if (!peca || !tecido || !tamanho || !cor || valor === undefined || estoque === undefined) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos obrigatórios.'
            });
        }

        if (!Number.isFinite(Number(valor)) || Number(valor) <= 0) {
            return res.status(400).json({
                mensagem: 'Informe um valor válido.'
            });
        }

        if (!Number.isInteger(Number(estoque)) || Number(estoque) < 0) {
            return res.status(400).json({
                mensagem: 'Informe uma quantidade de estoque válida.'
            });
        }

        const roupa = await Roupa.create({
            peca,
            tecido,
            tamanho,
            cor,
            valor: Number(valor),
            estoque: Number(estoque),
            descricao,
            imagem,
            categoriaId
        });

        return res.status(201).json({
            mensagem: 'Roupa cadastrada com sucesso!',
            roupa
        });

    } catch (erro) {
        console.error(erro);

        return res.status(400).json({
            mensagem: 'Erro ao cadastrar roupa.',
            erro: erro.message
        });
    }
});


// BUSCAR UMA ROUPA PELO ID
router.get('/roupas/:id/editar', async (req, res) => {
    try {
        const roupa = await Roupa.findByPk(req.params.id);

        if (!roupa) {
            return res.status(404).json({
                mensagem: 'Roupa não encontrada.'
            });
        }

        return res.status(200).json(roupa);

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: 'Erro ao buscar roupa.'
        });
    }
});


// ATUALIZAR ROUPA
router.put('/roupas/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const roupa = await Roupa.findByPk(req.params.id);

        if (!roupa) {
            return res.status(404).json({
                mensagem: 'Roupa não encontrada.'
            });
        }

        const camposPermitidos = [
            'peca',
            'tecido',
            'tamanho',
            'cor',
            'valor',
            'estoque',
            'descricao',
            'imagem',
            'categoriaId'
        ];

        const dadosAtualizados = {};

        for (const campo of camposPermitidos) {
            if (req.body[campo] !== undefined) {
                dadosAtualizados[campo] = req.body[campo];
            }
        }

        if (dadosAtualizados.valor !== undefined &&
            (!Number.isFinite(Number(dadosAtualizados.valor)) || Number(dadosAtualizados.valor) <= 0)) {
            return res.status(400).json({
                mensagem: 'Informe um valor válido.'
            });
        }

        if (dadosAtualizados.estoque !== undefined &&
            (!Number.isInteger(Number(dadosAtualizados.estoque)) || Number(dadosAtualizados.estoque) < 0)) {
            return res.status(400).json({
                mensagem: 'Informe uma quantidade de estoque válida.'
            });
        }

        await roupa.update(dadosAtualizados);

        return res.status(200).json({
            mensagem: 'Roupa atualizada com sucesso!',
            roupa
        });

    } catch (erro) {
        console.error(erro);

        return res.status(400).json({
            mensagem: 'Erro ao atualizar roupa.',
            erro: erro.message
        });
    }
});


// EXCLUIR ROUPA
router.delete('/roupas/:id', autenticar, autorizar('admin'), async (req, res) => {
    try {
        const roupa = await Roupa.findByPk(req.params.id);

        if (!roupa) {
            return res.status(404).json({
                mensagem: 'Roupa não encontrada.'
            });
        }

        await roupa.destroy();

        return res.status(200).json({
            mensagem: 'Roupa excluída com sucesso!'
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: 'Erro ao excluir roupa.'
        });
    }
});

module.exports = router;
