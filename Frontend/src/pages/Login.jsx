import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axiosConfig';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Smartphone, Laptop, Watch, ArrowLeft } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await api.post('/auth/login', formData);
            login(response.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Error al conectar con el servidor');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#020617] relative overflow-hidden font-sans">
            {/* Fondo Tecnológico Abstracto (Coherencia con Home) */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-cyan-500/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
            </div>

            {/* Elementos flotantes decorativos (Iconos Tech) */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 left-20 text-cyan-500/20 hidden lg:block"
            >
                <Laptop size={64} />
            </motion.div>
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 right-20 text-blue-500/20 hidden lg:block"
            >
                <Smartphone size={64} />
            </motion.div>

            {/* Back to Home Button */}
            <button
                onClick={() => navigate('/')}
                className="absolute top-8 left-8 flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800 hover:border-cyan-500/50 z-50 cursor-pointer"
            >
                <ArrowLeft size={18} />
                <span className="text-sm font-medium">Volver al Inicio</span>
            </button>

            {/* Tarjeta de Login */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="relative z-10 w-full max-w-sm"
            >
                {/* Icono de Usuario Flotante (Estilo Referencia) */}
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-[#020617] p-2 rounded-full border-4 border-[#1e293b]">
                        <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-4 rounded-full shadow-lg shadow-cyan-500/30">
                            <User size={32} className="text-white" />
                        </div>
                    </div>
                </div>

                {/* Cuerpo de la Tarjeta */}
                <div className="bg-[#1e293b]/80 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl pt-16 pb-8 px-8">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-white tracking-tight">TechStore Access</h2>
                        <p className="text-slate-400 text-sm mt-1">Panel Administrativo</p>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            className="bg-red-500/10 border border-red-900/50 rounded-lg p-3 mb-6"
                        >
                            <p className="text-red-400 text-xs text-center font-medium">{error}</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Email</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                                    <Mail size={18} />
                                </div>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="admin@techstore.com"
                                    className="block w-full pl-10 pr-3 py-2.5 bg-slate-900/50 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm shadow-inner"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                                    <Lock size={18} />
                                </div>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="block w-full pl-10 pr-3 py-2.5 bg-slate-900/50 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm shadow-inner"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center">
                                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-600 rounded bg-slate-800" />
                                <label htmlFor="remember-me" className="ml-2 block text-xs text-slate-400">Recordarme</label>
                            </div>
                            <div className="text-xs">
                                <a href="#" className="font-medium text-blue-500 hover:text-blue-400 transition-colors">¿Olvidaste tu clave?</a>
                            </div>
                        </div>

                        {/* Botón "Colgante" estilo referencia (Visualmente separado) */}
                        <div className="pt-4">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-sm font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                {isLoading ? (
                                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        INICIAR SESIÓN <ArrowRight size={16} className="ml-2" />
                                    </>
                                )}
                            </motion.button>
                        </div>
                    </form>
                </div>

                {/* Footer Decorativo */}
                <p className="text-center text-slate-600 text-xs mt-6">
                    &copy; 2026 TechStore Security System
                </p>
            </motion.div>
        </div>
    );
};

export default Login;