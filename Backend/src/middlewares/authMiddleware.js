const jwt = require('jsonwebtoken');
const { promisify } = require('util');
const User = require('../models/userModel')

// Verificar si el usuario esta loggeado
exports.protect = async (req, res, next) => {
    try {
        let token;

        // Buscar el token en los headers
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
            token = req.headers.authorization.split(' ')[1];
        }
        
        if (!token) {
            return res.status(401).json({
                status: 'fail',
                message: 'No se a iniciado sesion, por favor logueate para acceder'
            });
        }

        // Verificar la firma del token (si fue alterado, esto falla)
        const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

        // Verificar si el usuario todavia existe (Caso: Token valido, pero usuario borrado ayer)
        const currentUser = await User.findByPk(decoded.id);
        if (!currentUser) {
            return res.status(401).json({
                status: 'fail',
                message: 'El usuario de este token ya no existe'
            });
        }
        
        // Guardar el usuario en la solicitud
        req.user = currentUser;
        
        // Continuar con la siguiente funcion
        next();
    } catch (error) {
        console.error('🔴 ERROR DE AUTH:', error.name);
        console.error('🔴 MENSAJE:', error.message);
        return res.status(401).json({
            status: 'fail',
            message: 'Token invalido o expirado'
        });
    } 
};

// Verificar si el usuario tiene permiso (Roles)
// Se usa así: restrictTo('admin') o restrictTo('admin', 'comercial')
exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        // req.user viene del middleware protect
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                status: 'fail',
                message: 'No tienes permiso para realizar esta accion'
            });
        }
        next();
    };
};
