const User = require('../models/userModel');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: {
                exclude: ['password'] } // Seguridad: No se envia la contraseña hasheada
            });

        res.status(200).json({
            status: 'success',
            results: users.length,
            data: { users }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        
        if (!user) {
            return res.status(404).json({ status: 'fail', message: 'Usuario no encontrado' });
        }

        await user.destroy();

        res.status(204).json({
            status: 'success',
            data: null
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

exports.updateRole = async (req, res) => {
    try {
        const { role } = req.body;
        const user = await User.findByPk(req.params.id);

        if (!user) {
            return res.status(404).json({ status: 'fail', message: 'Usuario no encontrado' });
        }

        user.role = role;
        await user.save();

        res.status(200).json({
            status: 'success',
            data: { user }
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

exports.updateMe = async (req, res) => {
    try {
        // 1) Crear error si el usuario intenta actualizar password
        if (req.body.password || req.body.passwordConfirm) {
            return res.status(400).json({
                status: 'error',
                message: 'Esta ruta no es para actualizaciones de contraseña.'
            });
        }

        // 2) Filtrar campos no permitidos (ej: role)
        const { username, email } = req.body;
        
        // 3) Actualizar usuario
        const updatedUser = await User.findByPk(req.user.id);
        
        if (username) updatedUser.username = username;
        if (email) updatedUser.email = email;
        
        await updatedUser.save();

        res.status(200).json({
            status: 'success',
            data: {
                user: updatedUser
            }
        });
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        });
    }
};