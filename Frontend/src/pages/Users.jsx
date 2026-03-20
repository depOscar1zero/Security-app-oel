import { useState, useEffect, useContext } from 'react';
import api from '../utils/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import {
    LayoutDashboard,
    ShoppingBag,
    MessageCircle,
    Users as UsersIcon,
    Settings,
    LogOut,
    Trash2,
    Shield,
    ShieldOff,
    Search
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    // Menu Configuration
    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', active: false },
        { icon: ShoppingBag, label: 'Productos', path: '/products', active: false },
        { icon: MessageCircle, label: 'Posts', path: '/posts', active: false },
        { icon: UsersIcon, label: 'Usuarios', path: '/users', active: true },
        { icon: Settings, label: 'Configuración', path: '/settings', active: false },
    ];

    // Fetch Users
    const fetchUsers = async () => {
        try {
            const response = await api.get('/users');
            if (response.data && response.data.data && response.data.data.users) {
                setUsers(response.data.data.users);
            }
        } catch (error) {
            console.error("Error fetching users:", error);
            // Si es error de permisos, redirigir
            if (error.response && error.response.status === 403) {
                alert("No tienes permisos para ver esta página");
                navigate('/dashboard');
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("¿Estás seguro de que quieres eliminar este usuario? Esta acción no se puede deshacer.")) {
            return;
        }

        try {
            await api.delete(`/users/${id}`);
            setUsers(users.filter(u => u.id !== id));
            alert("Usuario eliminado correctamente");
        } catch (error) {
            console.error("Error deleting user:", error);
            alert("Error al eliminar usuario");
        }
    };

    const handleRoleChange = async (id, currentRole) => {
        const newRole = currentRole === 'admin' ? 'user' : 'admin';
        const action = newRole === 'admin' ? 'hacer ADMIN' : 'quitar ADMIN';

        if (!window.confirm(`¿Estás seguro de que quieres ${action} a este usuario?`)) {
            return;
        }

        try {
            await api.patch(`/users/${id}/role`, { role: newRole });
            setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u));
            alert(`Rol actualizado a ${newRole.toUpperCase()}`);
        } catch (error) {
            console.error("Error updating role:", error);
            alert("Error al actualizar rol");
        }
    };

    // Filter users
    const filteredUsers = users.filter(u =>
        u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                <main className="flex-1 overflow-y-auto relative no-scrollbar p-8">

                    {/* Header Mobile */}
                    <div className="md:hidden sticky top-0 z-30 bg-black/80 backdrop-blur-md p-4 mb-6 border-b border-slate-800 flex justify-center">
                        <h1 className="text-xl font-bold text-cyan-400">TECHSECURE</h1>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-2">Gestión de Usuarios</h2>
                                <p className="text-slate-400">Administra los usuarios y sus permisos del sistema.</p>
                            </div>

                            <div className="relative w-full md:w-64">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="text"
                                    placeholder="Buscar usuario..."
                                    className="w-full bg-slate-900 border border-slate-700 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        {isLoading ? (
                            <div className="flex justify-center p-20">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400" />
                            </div>
                        ) : (
                            <div className="bg-[#0f172a] rounded-xl border border-slate-800 overflow-hidden shadow-xl">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-slate-900/50 border-b border-slate-800 text-slate-400">
                                                <th className="px-6 py-4 font-semibold">Usuario</th>
                                                <th className="px-6 py-4 font-semibold">Email</th>
                                                <th className="px-6 py-4 font-semibold">Rol</th>
                                                <th className="px-6 py-4 font-semibold">Fecha Registro</th>
                                                <th className="px-6 py-4 font-semibold text-right">Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-800">
                                            {filteredUsers.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                                                        No se encontraron usuarios.
                                                    </td>
                                                </tr>
                                            ) : (
                                                filteredUsers.map((u) => (
                                                    <tr key={u.id} className="hover:bg-slate-800/30 transition-colors">
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white text-xs">
                                                                    {u.username[0].toUpperCase()}
                                                                </div>
                                                                <span className="font-medium text-white">{u.username}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 text-slate-300">
                                                            {u.email}
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${u.role === 'admin'
                                                                    ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                                                                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                                                }`}>
                                                                {u.role.toUpperCase()}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-slate-400 text-sm">
                                                            {new Date(u.createdAt).toLocaleDateString()}
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <div className="flex justify-end gap-2">
                                                                {u.id !== user.id && ( // Prevent self-actions
                                                                    <>
                                                                        <button
                                                                            onClick={() => handleRoleChange(u.id, u.role)}
                                                                            title={u.role === 'admin' ? "Quitar Admin" : "Hacer Admin"}
                                                                            className={`p-2 rounded-lg transition-colors ${u.role === 'admin'
                                                                                    ? 'bg-orange-500/10 text-orange-400 hover:bg-orange-500/20'
                                                                                    : 'bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20'
                                                                                }`}
                                                                        >
                                                                            {u.role === 'admin' ? <ShieldOff size={18} /> : <Shield size={18} />}
                                                                        </button>

                                                                        <button
                                                                            onClick={() => handleDelete(u.id)}
                                                                            title="Eliminar Usuario"
                                                                            className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                                                                        >
                                                                            <Trash2 size={18} />
                                                                        </button>
                                                                    </>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Users;
