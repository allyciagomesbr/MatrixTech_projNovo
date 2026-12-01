
const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Carrinho = sequelize.define('Carrinho', {

    usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false
},
    roupaId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    }
});

module.exports = Carrinho;
