const express = require('express');
const productController = require('../controllers/productController');
const authMiddleware = require('../middlewares/authMiddleware');
const upload = require('../utils/uploadUtils');

const router = express.Router();

// Public routes
router.get('/', productController.getAllProducts);

// Protected routes
router.use(authMiddleware.protect);

router.post('/',
    authMiddleware.restrictTo('admin', 'comercial'), // Solo admins y comerciales pueden crear productos
    upload.single('image'), // Solo una imagen
    productController.createProduct
);

module.exports = router;