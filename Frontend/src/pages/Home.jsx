import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Shield, Lock, Cpu, ArrowRight, Hexagon } from 'lucide-react';

const Home = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#020617] text-white font-sans overflow-hidden relative">

            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-cyan-500/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />

            {/* Navbar */}
            <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <Shield className="text-cyan-400" size={32} />
                    <span className="text-2xl font-bold tracking-wider">TECHSECURE</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
                    <button onClick={() => navigate('/blog')} className="hover:text-cyan-400 transition-colors uppercase">BLOG</button>
                    <button onClick={() => navigate('/news')} className="hover:text-cyan-400 transition-colors uppercase">NOTICIAS</button>
                    <button onClick={() => navigate('/products')} className="hover:text-cyan-400 transition-colors uppercase">PRODUCTOS</button>
                    <button onClick={() => navigate('/contact')} className="hover:text-cyan-400 transition-colors uppercase">CONTACTO</button>
                </div>
                <div className="flex items-center gap-4">
                    {user ? (
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="px-6 py-2 border border-cyan-500/30 text-cyan-400 rounded-full hover:bg-cyan-500/10 transition-all font-semibold tracking-wide"
                        >
                            IR AL PANEL
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={() => navigate('/register')}
                                className="px-6 py-2 border border-slate-700 text-slate-300 rounded-full hover:bg-slate-800 transition-all font-semibold tracking-wide"
                            >
                                REGISTRO
                            </button>
                            <button
                                onClick={() => navigate('/login')}
                                className="px-6 py-2 border border-cyan-500/30 text-cyan-400 rounded-full hover:bg-cyan-500/10 transition-all font-semibold tracking-wide"
                            >
                                LOGIN
                            </button>
                        </>
                    )}
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 max-w-7xl mx-auto px-8 py-20 flex flex-col md:flex-row items-center justify-between gap-12">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="md:w-1/2 space-y-6"
                >
                    <div className="inline-block px-3 py-1 bg-blue-900/30 border border-blue-500/30 rounded-full text-blue-400 text-xs font-bold tracking-widest mb-4">
                        NUEVA GENERACIÓN DE SEGURIDAD
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
                        <span className="block text-white">INNOVATIVE</span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                            SOLUTIONS
                        </span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
                        Protegemos tu infraestructura digital con la tecnología más avanzada.
                        Desde cifrado de extremo a extremo hasta monitoreo en tiempo real.
                        Tu seguridad es nuestra prioridad.
                    </p>

                    <div className="pt-4 flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => navigate('/login')}
                            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-none skew-x-[-10deg] hover:scale-105 transition-transform shadow-lg shadow-cyan-500/20"
                        >
                            <span className="block skew-x-[10deg]">EMPEZAR AHORA</span>
                        </button>
                        <button className="px-8 py-4 border border-slate-600 text-white font-bold rounded-none skew-x-[-10deg] hover:bg-slate-800 transition-colors">
                            <span className="block skew-x-[10deg]">SABER MÁS</span>
                        </button>
                    </div>
                </motion.div>

                {/* Cyber Visuals (Hexagons & Tech) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="md:w-1/2 relative min-h-[400px] flex items-center justify-center"
                >
                    {/* Abstract Hexagon Grid */}
                    <div className="relative w-full max-w-md aspect-square">
                        {/* Border Frame */}
                        <div className="absolute inset-0 border-2 border-cyan-500/20 rounded-lg transform rotate-3" />
                        <div className="absolute inset-0 border-2 border-blue-600/20 rounded-lg transform -rotate-3" />

                        {/* Image Container */}
                        <div className="absolute inset-4 bg-slate-900 overflow-hidden rounded-lg border border-slate-700 shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
                                alt="Cybersecurity"
                                className="w-full h-full object-cover opacity-60 hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent" />
                        </div>

                        {/* Floating Icons */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -right-8 -top-8 bg-[#0f172a] p-4 rounded-xl border border-cyan-500/30 shadow-lg shadow-cyan-500/10"
                        >
                            <Hexagon className="text-cyan-400" size={32} />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -left-8 -bottom-8 bg-[#0f172a] p-4 rounded-xl border border-blue-600/30 shadow-lg shadow-blue-600/10"
                        >
                            <Cpu className="text-blue-500" size={32} />
                        </motion.div>
                    </div>
                </motion.div>
            </main>

            {/* Tech Footer Elements */}
            <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-900 to-transparent" />
            <div className="absolute bottom-10 left-10 flex gap-2">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-cyan-500' : 'bg-slate-800'}`} />
                ))}
            </div>

        </div>
    );
};

export default Home;
