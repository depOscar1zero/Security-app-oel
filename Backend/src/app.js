const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const xss = require('xss-clean');
const hpp = require('hpp');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const path = require('path');
const authRouter = require('./routes/authRoutes');
const userRouter = require('./routes/userRoutes');
const productRouter = require('./routes/productRoutes');
const postRouter = require('./routes/postRoutes');

const app = express();

// SEGURIDAD 
// Headers HTTP (Helmet) (Oculta información del servidor al curlearlo)
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Rate Limiting (Límite de peticiones)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // cada 15 minutos (Lq linea se aplica asi para no escribir todos los milisegundos)
    max: 100, // máximo de 100 peticiones por IP
    message: 'Demasiadas peticiones. Por favor, intentalo de nuevo en 15 minutos.'
});
app.use('/api', limiter);

// Middelewares Base 
app.use(express.json({ limit: '10kb'})); // Límite de 10kb para las peticiones
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));
app.use(morgan('dev')); // Logging para desarrollo

// Seguridad de datos (XSS y HPP)
//app.use(xss()); // Prevenir inyección de scripts
app.use(hpp()); // Prevenir inyección de parámetros

// CORS (Restrictiva)
app.use(cors({
    // Cambiar '*' por la URL de la API
    origin: '*', 
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rutas
app.use('/api/posts', postRouter);
app.use('/api/comments', require('./routes/commentRoutes'));
app.use('/api/products', productRouter);
app.use('/api/users', userRouter);
app.use('/api/auth', authRouter);
app.use('/api/stats', require('./routes/statsRoutes'));
app.get('/', (req, res) => {
    res.send('Bienvenido a la API V1 de la Aplicación');
});

// Manejo global de errores
app.use((err, req, res, next) => {
    // 1. Si el error viene de Multer (archivo incorrecto)
    if (err.message === 'No es una imagen! Por favor sube solo imágenes.') {
        return res.status(400).json({
            status: 'fail',
            message: err.message
        });
    }

    // 2. Errores genéricos
    console.error('🔥 ERROR:', err); // Loguear en consola para ti
    res.status(500).json({
        status: 'error',
        message: 'Algo salió mal en el servidor.' // Mensaje seguro para el usuario
    });
});

module.exports = app;
 