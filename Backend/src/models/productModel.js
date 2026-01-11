const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate : {
            notEmpty: true,
            // Evita nombres excesivamente largos que puedan romper el frontend
            len: [3, 100]
        }
    },
    price: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
            min: 0 // Evita precios negativos
        }
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    image: {
        type: DataTypes.STRING, // Guardaremos la ruta, no la imagen en si
        allowNull: false
    },
    createBy: {
        type: DataTypes.UUID, // Relacion con el usuario que crea el producto
        allowNull: false
    }
});

module.exports = Product;
