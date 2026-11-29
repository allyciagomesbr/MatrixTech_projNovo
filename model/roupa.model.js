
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

    valor: {
        type: DataTypes.FLOAT,
        allowNull: false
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
