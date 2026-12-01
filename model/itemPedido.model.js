const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const ItemPedido = sequelize.define('ItemPedido', {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },

    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    },

    valorUnitario: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
});

module.exports = ItemPedido;