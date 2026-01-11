const Product = require('../models/productModel');
const fs = require('fs');
const path = require('path');

exports.createProduct = async (req, res) => {
    try {
        // verificar si se subio una imagen
        if (!req.file) {
            return res.status(400).json({ message: 'Por favor sube una imagen' });
        }

        const newProduct = await Product.create({
            name: req.body.name,
            price: req.body.price,
            description: req.body.description,
            image: req.file.filename,
            createBy: req.user.id
        });

        res.status(201).json({
            status: 'success',
            data: { product: newProduct }
        });
    } catch (error) {
        // Si falla la DB, borra la imagen subida
        if (req.file) {
            fs.unlink(`public/img/products/${req.file.filename}`, (err) => {});
        }
        return res.status(500).json({ message: error.message });
    }
};

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll();
        res.status(200).json({
            status: 'success',
            results: products.length,
            data: { products }
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};