
const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Roupa = sequelize.define('Roupas', {
    peca: {
        type: DataTypes.STRING,
        allowNull: false
    },

    tecido: {
        type: DataTypes.STRING,
        allowNull: false
    },

    tamanho: {
        type: DataTypes.STRING,
        allowNull: false
    },

    cor: {
        type: DataTypes.STRING,
        allowNull: false
    },

    valor: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    estoque: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },

    descricao: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    imagem: {
        type: DataTypes.STRING,
        allowNull: true
    },

    categoriaId: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
});

module.exports = Roupa;
