const express = require('express');
const productController = require('../controllers/productController');
const authMiddleware = require('../middlewares/authMiddleware');
const upload = require('../utils/uploadUtils');

const router = express.Router();

router.use(authMiddleware.protect);

router.get('/', productController.getAllProducts);

router.post('/',
    authMiddleware.restrictTo('admin', 'comercial'), // Solo admins y comerciales pueden crear productos
    upload.single('image'), // Solo una imagen
    productController.createProduct
);

module.exports = router;