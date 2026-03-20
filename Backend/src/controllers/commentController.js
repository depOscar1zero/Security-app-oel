const Comment = require('../models/commentModel');
const User = require('../models/userModel');
const createDOMPurify = require('dompurify');
const { JSDOM } = require('jsdom');

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

exports.getCommentsByPost = async (req, res) => {
    try {
        const comments = await Comment.findAll({
            where: { postId: req.params.postId },
            include: [{ model: User, attributes: ['username'] }],
            order: [['createdAt', 'DESC']]
        });
        res.status(200).json({ status: 'success', data: { comments } });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

exports.createComment = async (req, res) => {
    try {
        const cleanContent = DOMPurify.sanitize(req.body.content);
        
        const newComment = await Comment.create({
            content: cleanContent,
            userId: req.user.id, // From authMiddleware
            postId: req.body.postId
        });
        
        // Return with user info for immediate display
        const commentWithUser = await Comment.findByPk(newComment.id, {
            include: [{ model: User, attributes: ['username'] }]
        });

        res.status(201).json({ status: 'success', data: { comment: commentWithUser } });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};
