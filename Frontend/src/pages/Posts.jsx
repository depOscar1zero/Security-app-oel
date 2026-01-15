import { useState, useEffect, useContext } from 'react';
import api from '../utils/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    ShoppingBag,
    MessageSquare,
    Users,
    Settings,
    LogOut,
    Plus,
    Send,
    User,
    Calendar
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState({ title: '', content: '' });
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    // Menu Configuration (Duplicate of Dashboard for now)
    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', active: false },
        { icon: ShoppingBag, label: 'Productos', path: '/products', active: false },
        { icon: MessageSquare, label: 'Posts', path: '/posts', active: true },
        { icon: Users, label: 'Usuarios', path: '/users', active: false },
        { icon: Settings, label: 'Configuración', path: '/settings', active: false },
    ];

    // Fetch Posts
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get('/posts');
                console.log(response.data);
                // El backend devuelve { status: 'success', data: { posts: [...] } }
                if (response.data.data && response.data.data.posts) {
                    setPosts(response.data.data.posts);
                }
            } catch (error) {
                console.error("Error fetching posts:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPosts();
    }, []);

    // Handle Create Post
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await api.post('/posts', newPost);
            // Add new post to top of list
            if (response.data.data && response.data.data.post) {
                // Manually add author info usually returned by join, 
                // but for optimistic update we use current user
                const createdPost = {
                    ...response.data.data.post,
                    User: { username: user.username }
                };
                setPosts([createdPost, ...posts]);
                setNewPost({ title: '', content: '' });
            }
        } catch (error) {
            console.error("Error creating post:", error);
            alert("Error al publicar");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 font-sans flex overflow-hidden">
            {/* Sidebar Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-[#0f172a] border-r border-slate-700/30 h-screen fixed z-20">
                <div className="p-6 border-b border-slate-700/30 flex items-center justify-center">
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 tracking-wider">
                        TECHSECURE
                    </h1>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => navigate(item.path)}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${item.active
                                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-lg shadow-cyan-500/5'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-medium text-sm">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-700/50">
                    <button onClick={logout} className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors">
                        <LogOut size={18} />
                        <span className="text-sm font-medium">Cerrar Sesión</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 flex flex-col h-screen overflow-hidden">
                <main className="flex-1 overflow-y-auto p-6 bg-[#020617] relative">
                    {/* Background Glows */}
                    <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />

                    <div className="max-w-4xl mx-auto space-y-8 relative z-10">

                        {/* Header Section */}
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-white">Publicaciones y Noticias</h2>
                                <p className="text-slate-400 text-sm">Gestiona el blog de seguridad y tecnología.</p>
                            </div>
                        </div>

                        {/* Create Post Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-[#0f172a] border border-slate-700/30 rounded-xl p-6 shadow-xl"
                        >
                            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                <Plus size={20} className="text-cyan-400" /> Nueva Publicación
                            </h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Título del artículo..."
                                        className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium"
                                        value={newPost.title}
                                        onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <textarea
                                        rows="4"
                                        placeholder="¿Qué novedades de seguridad hay hoy? (Soporta HTML básico sanitizado)"
                                        className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-slate-300 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none"
                                        value={newPost.content}
                                        onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg font-medium transition-all shadow-lg shadow-cyan-600/20 disabled:opacity-50"
                                    >
                                        {isSubmitting ? 'Publicando...' : <><Send size={18} /> Publicar</>}
                                    </button>
                                </div>
                            </form>
                        </motion.div>

                        {/* Posts Feed */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-white mb-4 border-b border-slate-800 pb-2">Feed Reciente</h3>

                            {isLoading ? (
                                <p className="text-slate-500 text-center py-10">Cargando publicaciones...</p>
                            ) : posts.length === 0 ? (
                                <p className="text-slate-500 text-center py-10">No hay publicaciones aún. ¡Sé el primero!</p>
                            ) : (
                                <AnimatePresence>
                                    {posts.map((post) => (
                                        <motion.article
                                            key={post.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            className="bg-[#0f172a] border border-slate-700/30 rounded-xl p-6 hover:border-cyan-500/30 transition-colors"
                                        >
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h4 className="text-xl font-bold text-white mb-1">{post.title}</h4>
                                                    <div className="flex items-center gap-4 text-xs text-slate-400">
                                                        <span className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-full border border-slate-700">
                                                            <User size={12} className="text-cyan-400" /> {post.User?.username || 'Anónimo'}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Calendar size={12} className="text-cyan-400" /> {new Date(post.createdAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Render HTML Content Safely (Sanitized in Backend) */}
                                            <div
                                                className="prose prose-invert prose-sm max-w-none text-slate-300"
                                                dangerouslySetInnerHTML={{ __html: post.content }}
                                            />
                                        </motion.article>
                                    ))}
                                </AnimatePresence>
                            )}
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
};

export default Posts;
