const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// Aplicar protección a todas las rutas debajo de esta linea
router.use(authMiddleware.protect);

// Rutas para el usuario actual
router.patch('/updateMe', userController.updateMe);

// Solo el admin puede acceder a estas rutas
router.get('/', authMiddleware.restrictTo('admin'), userController.getAllUsers);
router.delete('/:id', authMiddleware.restrictTo('admin'), userController.deleteUser);
router.patch('/:id/role', authMiddleware.restrictTo('admin'), userController.updateRole);

module.exports = router;

