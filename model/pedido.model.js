
const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Pedido = sequelize.define('Pedido', {
    dataPedido: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },

    status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'Pendente'
    },

    valorTotal: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0
    },

    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Pedido;
