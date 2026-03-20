import { useState, useEffect, useContext } from 'react';
import api from '../utils/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    ShoppingBag,
    MessageCircle,
    Users,
    Settings,
    LogOut,
    Send,
    MoreHorizontal,
    BadgeCheck,
    Heart,
    Image as ImageIcon
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState({ title: '', content: '' });
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Local state for interactivity
    const [likedPosts, setLikedPosts] = useState(new Set());
    const [likeCounts, setLikeCounts] = useState({});

    // Comment state
    const [activeCommentPost, setActiveCommentPost] = useState(null);
    const [commentText, setCommentText] = useState('');
    const [postComments, setPostComments] = useState({}); // { postId: [comments] }
    const [loadingComments, setLoadingComments] = useState({}); // { postId: boolean }

    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    // Menu Configuration
    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', active: false },
        { icon: ShoppingBag, label: 'Productos', path: '/products', active: false },
        { icon: MessageCircle, label: 'Posts', path: '/posts', active: true },
        { icon: Users, label: 'Usuarios', path: '/users', active: false },
        { icon: Settings, label: 'Configuración', path: '/settings', active: false },
    ];

    // Fetch Posts
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get('/posts');
                if (response.data.data && response.data.data.posts) {
                    const fetchedPosts = response.data.data.posts;
                    setPosts(fetchedPosts);

                    // Initialize random like counts (Likes still simulated for now)
                    const initialLikes = {};
                    fetchedPosts.forEach(p => {
                        initialLikes[p.id] = Math.floor(Math.random() * 100) + 5;
                    });
                    setLikeCounts(initialLikes);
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
            if (response.data.data && response.data.data.post) {
                const createdPost = {
                    ...response.data.data.post,
                    User: { username: user.username },
                    views: 0
                };
                setPosts([createdPost, ...posts]);
                setNewPost({ title: '', content: '' });
                setLikeCounts(prev => ({ ...prev, [createdPost.id]: 0 }));
            }
        } catch (error) {
            console.error("Error creating post:", error);
            alert("Error al publicar");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleLike = (postId) => {
        // Likes are still local simulation
        setLikedPosts(prev => {
            const newSet = new Set(prev);
            if (newSet.has(postId)) {
                newSet.delete(postId);
                setLikeCounts(prevCounts => ({ ...prevCounts, [postId]: prevCounts[postId] - 1 }));
            } else {
                newSet.add(postId);
                setLikeCounts(prevCounts => ({ ...prevCounts, [postId]: prevCounts[postId] + 1 }));
            }
            return newSet;
        });
    };

    const fetchComments = async (postId) => {
        if (postComments[postId]) return; // Already loaded

        setLoadingComments(prev => ({ ...prev, [postId]: true }));
        try {
            const response = await api.get(`/comments/${postId}`);
            if (response.data.data && response.data.data.comments) {
                setPostComments(prev => ({
                    ...prev,
                    [postId]: response.data.data.comments
                }));
            }
        } catch (error) {
            console.error("Error fetching comments:", error);
        } finally {
            setLoadingComments(prev => ({ ...prev, [postId]: false }));
        }
    };

    const handleCommentClick = (postId) => {
        if (activeCommentPost === postId) {
            setActiveCommentPost(null);
        } else {
            setActiveCommentPost(postId);
            setCommentText('');
            // Fetch comments when opening
            fetchComments(postId);
        }
    };

    const submitComment = async (postId) => {
        if (!commentText.trim()) return;

        try {
            const response = await api.post('/comments', {
                postId,
                content: commentText
            });

            if (response.data.data && response.data.data.comment) {
                const newComment = response.data.data.comment;
                setPostComments(prev => ({
                    ...prev,
                    [postId]: [newComment, ...(prev[postId] || [])]
                }));
                setCommentText('');
            }
        } catch (error) {
            console.error("Error posting comment:", error);
            alert("Error al enviar comentario");
        }
    };

    return (
        <div className="min-h-screen bg-black text-slate-200 font-sans flex overflow-hidden">
            {/* Sidebar Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-[#0f172a] border-r border-slate-800 h-screen fixed z-20">
                <div className="p-6 border-b border-slate-800 flex items-center justify-center">
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 tracking-wider">
                        TECHSECURE
                    </h1>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => navigate(item.path)}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-full transition-all ${item.active
                                ? 'bg-cyan-500/10 text-cyan-400 font-bold'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <item.icon size={22} strokeWidth={item.active ? 3 : 2} />
                            <span className="text-lg">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button onClick={logout} className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-500/10 text-red-400 rounded-full hover:bg-red-500/20 transition-colors font-bold">
                        <LogOut size={20} />
                        <span>Cerrar Sesión</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 flex flex-col h-screen overflow-hidden bg-black">
                <main className="flex-1 overflow-y-auto relative no-scrollbar">

                    {/* Header Mobile */}
                    <div className="md:hidden sticky top-0 z-30 bg-black/80 backdrop-blur-md p-4 border-b border-slate-800 flex justify-center">
                        <h1 className="text-xl font-bold text-cyan-400">TECHSECURE</h1>
                    </div>

                    <div className="max-w-2xl mx-auto min-h-screen border-x border-slate-800">
                        {/* New Post Input Block */}
                        <div className="border-b border-slate-800 p-4 sticky top-0 bg-black/80 backdrop-blur-md z-20">
                            <form onSubmit={handleSubmit}>
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex-shrink-0 flex items-center justify-center font-bold text-white">
                                        {user?.username?.[0]?.toUpperCase() || 'U'}
                                    </div>
                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            placeholder="Título (Opcional)"
                                            className="w-full bg-transparent text-white font-bold text-lg placeholder-slate-500 focus:outline-none mb-2"
                                            value={newPost.title}
                                            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                                        />
                                        <textarea
                                            rows="2"
                                            placeholder="¡¿Qué está pasando en ciberseguridad?! "
                                            className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none resize-none text-lg"
                                            value={newPost.content}
                                            onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                                            required
                                        />
                                        <div className="flex justify-end items-center mt-4 pt-4 border-t border-slate-800">
                                            <button
                                                type="submit"
                                                disabled={isSubmitting || !newPost.content.trim()}
                                                className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-1.5 px-6 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                            >
                                                {isSubmitting ? 'Posteando...' : 'Postear'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>

                        {/* Feed */}
                        {isLoading ? (
                            <div className="flex justify-center p-10">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400" />
                            </div>
                        ) : (
                            <AnimatePresence>
                                {posts.map((post) => {
                                    const isLiked = likedPosts.has(post.id);
                                    const likes = likeCounts[post.id] || 0;
                                    const comments = postComments[post.id] || [];
                                    const commentCount = comments.length;

                                    return (
                                        <motion.article
                                            key={post.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="border-b border-slate-800 p-4 hover:bg-slate-900/20 transition-colors cursor-pointer"
                                        >
                                            <div className="flex gap-3">
                                                {/* Left: Avatar */}
                                                <div className="flex-shrink-0">
                                                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold select-none">
                                                        {post.User?.username?.[0]?.toUpperCase() || 'A'}
                                                    </div>
                                                </div>

                                                {/* Right: Content */}
                                                <div className="flex-1 min-w-0">
                                                    {/* Header Line */}
                                                    <div className="flex items-start justify-between">
                                                        <div className="flex items-center gap-1.5 flex-wrap">
                                                            <span className="font-bold text-white text-[15px] truncate">
                                                                {post.User?.username || 'Anónimo'}
                                                            </span>
                                                            <BadgeCheck size={16} className="text-blue-400 fill-blue-400/10" />
                                                            <span className="text-slate-500 text-[15px] truncate">
                                                                @{post.User?.username?.toLowerCase().replace(/\s/g, '') || 'anonimo'}
                                                            </span>
                                                            <span className="text-slate-500 text-[15px]">·</span>
                                                            <span className="text-slate-500 text-[15px] hover:underline">
                                                                {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <button className="text-slate-500 hover:text-cyan-400 p-1 rounded-full hover:bg-cyan-500/10 transition-colors">
                                                                <MoreHorizontal size={18} />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Body Text */}
                                                    <div className="mt-1 text-[15px] text-slate-200 leading-normal whitespace-pre-wrap break-words">
                                                        {post.title && <div className="font-bold mb-1 block">{post.title}</div>}
                                                        <div dangerouslySetInnerHTML={{ __html: post.content }} />
                                                        <div className="mt-3 text-cyan-400">
                                                            #cybersecurity #hacking #tech
                                                        </div>
                                                    </div>

                                                    {/* Stats Row (Time & Views) */}
                                                    <div className="flex items-center gap-2 mt-3 text-slate-500 text-sm border-b border-slate-800 pb-3">
                                                        <span>{new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                        <span>·</span>
                                                        <span>{new Date(post.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                                        <span>·</span>
                                                        <span className="text-white font-bold">{post.views || 0}</span>
                                                        <span>Views</span>
                                                    </div>

                                                    {/* Actions Bar */}
                                                    <div className="flex items-center justify-start gap-12 mt-3 max-w-md">
                                                        <button
                                                            onClick={() => handleCommentClick(post.id)}
                                                            className="group flex items-center gap-1.5 text-slate-500 hover:text-cyan-400 transition-colors"
                                                        >
                                                            <div className="p-2 rounded-full group-hover:bg-cyan-500/10 transition-colors">
                                                                <MessageCircle size={18} />
                                                            </div>
                                                            <span className="text-xs group-hover:text-cyan-400">
                                                                {loadingComments[post.id] ? '...' : commentCount > 0 ? commentCount : ''}
                                                            </span>
                                                        </button>

                                                        <button
                                                            onClick={() => handleLike(post.id)}
                                                            className={`group flex items-center gap-1.5 transition-colors ${isLiked ? 'text-pink-500' : 'text-slate-500 hover:text-pink-500'}`}
                                                        >
                                                            <div className="p-2 rounded-full group-hover:bg-pink-500/10 transition-colors">
                                                                <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
                                                            </div>
                                                            <span className="text-xs group-hover:text-pink-500">{likes}</span>
                                                        </button>
                                                    </div>

                                                    {/* Comments Section */}
                                                    {activeCommentPost === post.id && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: 'auto' }}
                                                            className="mt-4 pt-4 border-t border-slate-800"
                                                        >
                                                            <div className="flex gap-3 mb-4">
                                                                <input
                                                                    type="text"
                                                                    value={commentText}
                                                                    onChange={(e) => setCommentText(e.target.value)}
                                                                    placeholder="Escribe tu respuesta..."
                                                                    className="flex-1 bg-slate-900 border border-slate-700 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-cyan-500"
                                                                    autoFocus
                                                                />
                                                                <button
                                                                    onClick={() => submitComment(post.id)}
                                                                    className="bg-cyan-600 text-white p-2 rounded-full hover:bg-cyan-500 transition-colors"
                                                                >
                                                                    <Send size={16} />
                                                                </button>
                                                            </div>

                                                            {/* Real Comments List */}
                                                            {loadingComments[post.id] ? (
                                                                <div className="text-center text-slate-500 text-sm">Cargando comentarios...</div>
                                                            ) : (
                                                                <div className="space-y-3 pl-4 border-l-2 border-slate-800">
                                                                    {comments.length === 0 ? (
                                                                        <p className="text-slate-500 text-xs">Sé el primero en comentar.</p>
                                                                    ) : (
                                                                        comments.map((comment) => (
                                                                            <div key={comment.id} className="text-sm">
                                                                                <div className="flex gap-2 items-baseline">
                                                                                    <span className="font-bold text-white">{comment.User?.username || 'Anónimo'}</span>
                                                                                    <span className="text-slate-500 text-xs">{new Date(comment.createdAt).toLocaleTimeString()}</span>
                                                                                </div>
                                                                                <p className="text-slate-300">{comment.content}</p>
                                                                            </div>
                                                                        ))
                                                                    )}
                                                                </div>
                                                            )}
                                                        </motion.div>
                                                    )}

                                                </div>
                                            </div>
                                        </motion.article>
                                    );
                                })}
                            </AnimatePresence>
                        )}
                        <div className="p-10 text-center text-slate-500 border-t border-slate-800">
                            Estás al día con las novedades de seguridad
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Posts;
