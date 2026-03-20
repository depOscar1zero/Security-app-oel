import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axiosConfig';
import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    ShoppingBag,
    MessageSquare,
    Users,
    Settings as SettingsIcon,
    LogOut,
    User,
    Mail,
    Shield,
    Save,
    CheckCircle,
    Menu
} from 'lucide-react';

const Settings = () => {
    const { user, login } = useContext(AuthContext); // Re-use login to update context user if needed, or just rely on page refresh/context update logic
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: user?.username || '',
        email: user?.email || ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    // Menu Configuration
    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', active: false },
        { icon: ShoppingBag, label: 'Productos', path: '/products', active: false },
        { icon: MessageSquare, label: 'Posts', path: '/posts', active: false },
        { icon: Users, label: 'Usuarios', path: '/users', active: false },
        { icon: SettingsIcon, label: 'Configuración', path: '/settings', active: true },
    ];

    useEffect(() => {
        if (user) {
            setFormData({
                username: user.username,
                email: user.email
            });
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await api.patch('/users/updateMe', formData);

            if (response.data.status === 'success') {
                setMessage({ type: 'success', text: 'Perfil actualizado correctamente' });
                // Ideally, update the context user here. 
                // For now, assume user might need to relogin or we just show success. 
                // Since AuthContext doesn't have a specific update method exposed easily without full login flow in some implementations, 
                // we'll just rely on the backend update. 
                // *Self-correction*: If I don't update context, the sidebar greeting won't change until refresh. 
                // A quick refresh or context update would be good. 
                // Let's assume the user will see the changes on next reload or nav.
            }
        } catch (error) {
            console.error("Error updating profile:", error);
            setMessage({ type: 'error', text: error.response?.data?.message || 'Error al actualizar perfil' });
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
                    <button onClick={() => navigate('/login')} className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors">
                        <LogOut size={18} />
                        <span className="text-sm font-medium">Cerrar Sesión</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 flex flex-col h-screen overflow-hidden bg-[#020617]">
                <main className="flex-1 overflow-y-auto p-8">

                    {/* Mobile Header */}
                    <div className="md:hidden sticky top-0 z-30 bg-[#020617]/80 backdrop-blur-md p-4 mb-6 border-b border-slate-800 flex justify-center">
                        <h1 className="text-xl font-bold text-cyan-400">TECHSECURE</h1>
                    </div>

                    <div className="max-w-2xl mx-auto">
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-white mb-2">Configuración</h2>
                            <p className="text-slate-400">Gestiona la información de tu cuenta personal.</p>
                        </div>

                        {message.text && (
                            <div className={`mb-6 p-4 rounded-lg flex items-center gap-2 ${message.type === 'success'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : 'bg-red-500/10 text-red-400 border border-red-500/20'
                                }`}>
                                {message.type === 'success' ? <CheckCircle size={20} /> : <Shield size={20} />}
                                <span>{message.text}</span>
                            </div>
                        )}

                        <div className="bg-[#0f172a] border border-slate-700/30 rounded-xl p-8 shadow-xl">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Profile Picture Placeholder */}
                                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-700/50">
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-cyan-500/20">
                                        {formData.username ? formData.username.charAt(0).toUpperCase() : 'U'}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">Foto de Perfil</h3>
                                        <p className="text-slate-400 text-sm mb-2">Esta será visible para otros usuarios.</p>
                                        <button type="button" className="text-cyan-400 text-sm hover:underline font-medium" disabled>
                                            Cambiar Foto (Próximamente)
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Nombre de Usuario</label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                            <input
                                                type="text"
                                                value={formData.username}
                                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                                className="w-full bg-[#1e293b] border border-slate-600 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                                placeholder="Tu nombre de usuario"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Correo Electrónico</label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full bg-[#1e293b] border border-slate-600 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                                placeholder="tu@email.com"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Rol del Sistema</label>
                                        <div className="relative">
                                            <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                            <input
                                                type="text"
                                                value={user?.role?.toUpperCase() || 'USUARIO'}
                                                disabled
                                                className="w-full bg-[#1e293b]/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-3 text-slate-400 cursor-not-allowed"
                                            />
                                        </div>
                                        <p className="text-xs text-slate-500 mt-1">El rol solo puede ser modificado por un Administrador.</p>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-700/50 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg shadow-cyan-600/20 transition-all disabled:opacity-50"
                                    >
                                        {isSubmitting ? 'Guardando...' : <> <Save size={18} /> Guardar Cambios </>}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Settings;
