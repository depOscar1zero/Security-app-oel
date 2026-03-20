const express = require('express');
const statsController = require('../controllers/statsController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authMiddleware.protect);

router.get('/', statsController.getDashboardStats);

module.exports = router;
