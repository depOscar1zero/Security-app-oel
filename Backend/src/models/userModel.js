const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    // SEGURIDAD : UUID en lugar de ID autoincremental
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true, // No debe permitir espacios o estar vacio
            len: [3, 50]
        }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // No debe permitir emails duplicados
        validate: {
            isEmail: true // Debe ser un email válido
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        // Aquí guardaremos el HASH, nunca el texto plano
    },
    role: {
        type: DataTypes.ENUM('admin', 'comercial'),
        defaultValue: 'comercial',
        allowNull: false
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    timestamps: true   
});

module.exports = User;
