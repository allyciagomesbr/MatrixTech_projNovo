
const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Perfil = sequelize.define('Perfil', {
    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    endereco: {
        type: DataTypes.STRING,
        allowNull: true
    },

    cidade: {
        type: DataTypes.STRING,
        allowNull: true
    },

    estado: {
        type: DataTypes.STRING,
        allowNull: true
    },

    dataNascimento: {
        type: DataTypes.DATEONLY,
        allowNull: true
    }
});

module.exports = Perfil;
