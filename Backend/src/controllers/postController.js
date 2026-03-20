const Post = require('../models/postModel');
const User = require('../models/userModel');
const createDOMPurify = require('dompurify');
const { JSDOM } = require('jsdom');

// Configuracion de Purify (Limpiador de HTML)
const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

exports.getAllPosts = async (req, res) => {
    try {
        const posts = await Post.findAll({
            include: [{ model: User, attributes: ['username'] }], // Join para traer el nombre del autor
            order: [['createdAt', 'DESC']] // Ordenar por fecha de creacion
        });

        // Simulación de "Views": Incrementamos la vista cada vez que se cargan en el feed
        // Ojo: Esto es intensivo en producción, pero cumple con el requisito de "views reales" simples
        for (const post of posts) {
            post.increment('views');
        }

        res.status(200).json({ status: 'success', data: { posts } });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

exports.createPost = async (req, res) => {
    try {
        //SEGURIDAD: Sanitización (XSS Prevention)
        // Limpiamos el HTML entrante antes de que toque la base de datos
        const cleanContent = DOMPurify.sanitize(req.body.content);

        const newPost = await Post.create({
            title: req.body.title,
            content: cleanContent,
            authorId: req.user.id
        });

        res.status(201).json({ status: 'success', data: { post: newPost } });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};