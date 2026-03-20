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
    authMiddleware.restrictTo('admin', 'user'), // Admin y User pueden crear
    upload.single('image'),
    productController.createProduct
);

router.patch('/:id',
    authMiddleware.restrictTo('admin'), // Solo admin puede editar
    upload.single('image'),
    productController.updateProduct
);

router.delete('/:id',
    authMiddleware.restrictTo('admin'), // Solo admin puede eliminar
    productController.deleteProduct
);

module.exports = router;