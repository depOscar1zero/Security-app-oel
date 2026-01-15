const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Helper para firmar tokens JWT
const signToken = (id, username, role) => {
    return jwt.sign({ id, username, role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};

exports.register = async (req, res) => {
    try {
        // Extraer datos (!Solo datos especificos)
        const { username, email, password, role } = req.body;

        // Hashing (Cifrado) de la contraseña
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(password, salt);
    
        // Crear Usuario
        const newUser = await User.create({
            username,
            email,
            password: hashedPassword,
            role, // En producción, esto no deberia dejarse abierto al publico
        });

        // Generar token
        const token = signToken(newUser.id, newUser.username, newUser.role);

        // Enviar respuesta
        res.status(201).json({
            status: 'success',
            token,
            data: {
                user: newUser
            }
        });
    } catch (error) {
        res.status(400).json({
            status: 'fail',
            message: error.message
        });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validar datos
        if (!email || !password) {
            return res.status(400).json({
                status: 'fail',
                message: 'Email y contraseña son obligatorios'
            });
        }

        // Buscar usuario y traer el campo password (que viene hasheado)
        const user = await User.findOne({ where: { email } });

        // Verificar contraseña
        // Seguridad : Usamos un mensaje generico para NO revelar si el email existe
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                status: 'fail',
                message: 'Cedenciales incorrectas'
            });
        }

        // Si todo bien, enviar token
        const token = signToken(user.id, user.username, user.role);

        res.status(200).json({
            status: 'success',
            token
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Error en el servidor'
        })
    }
};