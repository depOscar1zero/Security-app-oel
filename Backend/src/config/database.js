const { Sequelize } = require('sequelize');
require('dotenv').config();

// Configuración de la base de datos
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: 'postgres',
        logging: false, // Desactivar logs SQL en consola para no exponer datos sensibles

        // Pool de conexiones para evitar saturar la base de datos
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);

// Verificación Inicial
sequelize.authenticate()
    .then(() => console.log('[DB] Conexión exitosa'))
    .catch(err => console.log('[DB] Error de conexión:', err));

module.exports = sequelize;