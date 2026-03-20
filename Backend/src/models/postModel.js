const { DataTypes } = require ('sequelize');
const sequelize = require('../config/database');

const Post = sequelize.define('Post', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
        //NOTA DE SEGURIDAD: Aqui se guardara HTML.
        // Debemos aegurarnos de limpiarlo ANTES de guardarlo o AL mostrarlo        
    },
    authorId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    views: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    timestamps:true
});

module.exports = Post;
