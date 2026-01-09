const express = require('express');
const authController = require('../controllers/authController');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// Middleware para validacion simple
const validateRegister = [
    body('email').isEmail().withMessage('Email no válido').normalizeEmail(),
    body('password').isLength({ min: 8 }).withMessage('Password debe tener al menos 8 caracteres'),
    body('username').notEmpty().withMessage('Nombre Requerido'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

router.post('/register', validateRegister, authController.register);
router.post('/login', authController.login);

module.exports = router;
