import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axiosConfig';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    LogOut,
    LayoutDashboard,
    ShoppingBag,
    Users,
    Settings,
    Bell,
    Menu,
    Search,
    MessageSquare,
    Eye
} from 'lucide-react';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [stats, setStats] = useState({ users: 0, products: 0, posts: 0, views: 0 });
    const navigate = useNavigate();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', active: true },
        { icon: ShoppingBag, label: 'Productos', path: '/products', active: false },
        { icon: MessageSquare, label: 'Posts', path: '/posts', active: false },
        { icon: Users, label: 'Usuarios', path: '/users', active: false },
        { icon: Settings, label: 'Configuración', path: '/settings', active: false },
    ];

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/stats');
                if (response.data.data) {
                    setStats(response.data.data);
                }
            } catch (error) {
                console.error("Error fetching stats:", error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 font-sans flex overflow-hidden">

            {/* Sidebar Desktop */}
            <motion.aside
                initial={{ x: -250 }}
                animate={{ x: 0 }}
                className={`hidden md:flex flex-col w-64 bg-[#0f172a] border-r border-slate-700/30 h-screen fixed z-20 transition-all duration-300`}
            >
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
                    <button
                        onClick={() => {
                            logout();
                            navigate('/login');
                        }}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors"
                    >
                        <LogOut size={18} />
                        <span className="text-sm font-medium">Cerrar Sesión</span>
                    </button>
                </div>
            </motion.aside>

            {/* Main Content Wrapper */}
            <div className="flex-1 md:ml-64 flex flex-col h-screen overflow-hidden">

                {/* Header */}
                <header className="h-16 bg-[#0f172a]/50 backdrop-blur-md border-b border-slate-700/30 flex items-center justify-between px-6 sticky top-0 z-10">
                    <div className="flex items-center space-x-4">
                        <button className="md:hidden text-slate-400 hover:text-white">
                            <Menu size={24} />
                        </button>
                        <div className="relative hidden sm:block">
                            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Buscar..."
                                className="bg-slate-900/50 border border-slate-700/50 rounded-full pl-10 pr-4 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-cyan-500 w-64 transition-colors"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="relative text-slate-400 hover:text-white transition-colors">
                            <Bell size={20} />
                            <span className="absolute -top-1 -right-1 h-2 w-2 bg-cyan-500 rounded-full animate-pulse"></span>
                        </button>
                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-cyan-500/20">
                            {user?.username ? user.username.charAt(0).toUpperCase() : 'U'}
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <main className="flex-1 overflow-y-auto p-6 bg-[#020617] relative">
                    {/* Background Glows */}
                    <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />

                    <div className="max-w-7xl mx-auto space-y-8 relative z-10">

                        {/* Welcome Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-gradient-to-r from-blue-900/10 to-cyan-900/10 border border-cyan-500/10 rounded-2xl p-6 relative overflow-hidden"
                        >
                            <div className="relative z-10">
                                <h2 className="text-2xl font-bold text-white mb-2">
                                    ¡Bienvenido de nuevo, {user?.username || 'Admin'}! 👋
                                </h2>
                                <p className="text-slate-400 max-w-xl">
                                    Aquí tienes un resumen de lo que está pasando en tu tienda hoy.
                                    El sistema está funcionando al 100% de seguridad.
                                </p>
                            </div>
                            <div className="absolute right-0 bottom-0 opacity-10">
                                <LayoutDashboard size={150} />
                            </div>
                        </motion.div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            {[
                                { title: 'Usuarios Totales', value: stats.users || '0', color: 'blue', icon: Users },
                                { title: 'Productos Activos', value: stats.products || '0', color: 'indigo', icon: ShoppingBag },
                                { title: 'Posts en Feed', value: stats.posts || '0', color: 'purple', icon: MessageSquare },
                                { title: 'Vistas Totales', value: stats.views || '0', color: 'green', icon: Eye }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-[#0f172a] border border-slate-700/30 rounded-xl p-6 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-900/10 group"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-3 rounded-lg bg-slate-800 text-cyan-400 group-hover:text-cyan-300 transition-colors`}>
                                            <stat.icon size={24} />
                                        </div>
                                    </div>
                                    <h3 className="text-slate-400 text-sm font-medium">{stat.title}</h3>
                                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Recent Activity Placeholders */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="bg-[#1e293b] border border-slate-700/50 rounded-xl p-6">
                                <h3 className="text-lg font-bold text-white mb-4">Actividad Reciente</h3>
                                <div className="space-y-4">
                                    {[1, 2, 3].map((item) => (
                                        <div key={item} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                <div className="h-2 w-2 bg-cyan-500 rounded-full"></div>
                                                <span className="text-slate-300 text-sm">Nuevo inicio de sesión detectado</span>
                                            </div>
                                            <span className="text-slate-500 text-xs">Hace 2 min</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-[#1e293b] border border-slate-700/50 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                                <div className="p-4 bg-slate-800 rounded-full mb-3">
                                    <LogOut size={24} className="text-slate-400" />
                                </div>
                                <h3 className="text-white font-medium mb-1">Cerrar Sesión</h3>
                                <p className="text-slate-500 text-sm mb-4">Finalizar tu sesión actual de forma segura.</p>
                                <button
                                    onClick={() => {
                                        logout();
                                        navigate('/login');
                                    }}
                                    className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors text-sm font-medium"
                                >
                                    Desconectar
                                </button>
                            </div>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
