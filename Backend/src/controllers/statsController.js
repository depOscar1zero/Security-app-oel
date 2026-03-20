const User = require('../models/userModel');
const Product = require('../models/productModel');
const Post = require('../models/postModel');

exports.getDashboardStats = async (req, res) => {
    try {
        const usersCount = await User.count();
        const productsCount = await Product.count();
        const postsCount = await Post.count();
        
        // Sum total views from all posts
        const totalViews = await Post.sum('views') || 0;

        res.status(200).json({
            status: 'success',
            data: {
                users: usersCount,
                products: productsCount,
                posts: postsCount,
                views: totalViews
            }
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};
