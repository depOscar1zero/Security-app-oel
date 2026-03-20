const express = require('express');
const commentController = require('../controllers/commentController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/:postId', commentController.getCommentsByPost);
router.post('/', authMiddleware.protect, commentController.createComment);

module.exports = router;
