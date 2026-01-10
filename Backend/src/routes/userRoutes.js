const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// Aplicar protección a todas las rutas debajo de esta linea
router.use(authMiddleware.protect);

// Solo el admin puede acceder a estas rutas
router.get('/', authMiddleware.restrictTo('admin'), userController.getAllUsers);

module.exports = router;

