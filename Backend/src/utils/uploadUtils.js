const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Configuracion de Almacenamiento
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/img/products')
    },
    filename: (req, file, cb) => {
        // Seguridad: Renombrar archivos
        // Evitar que alguien suba "virus.jpg" y luego lo busque por ese nombre
        // Además, evita que se sobreescriba un archivo con el mismo nombre
        const ext = file.mimetype.split('/')[1];
        cb(null, `product-${uuidv4()}.${ext}`);
    }
});

// Filtro de archivos (El portero)
const multerFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image')) {
        cb(null, true);
    } else {
        // Si no es imagen, rechaza inmediatamente
        cb(new Error('No es una imagen, por favor suba solo imagenes'), false);
    }
};

// Inicializar multer
const upload = multer({
    storage: storage,
    fileFilter: multerFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    }
});

module.exports = upload;