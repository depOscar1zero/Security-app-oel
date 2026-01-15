const express = require('express');
const postController = require('../controllers/postController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// Ruta PUBLICA (Cualquiera puede leer)
// No usamos authMiddleware.protect aqui
router.get('/', postController.getAllPosts);

// Ruta PROTEGIDA (Solo usuarios autenticados pueden crear)
router.post('/',
     authMiddleware.protect, postController.createPost
);

module.exports = router;
