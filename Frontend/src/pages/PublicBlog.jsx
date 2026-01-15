import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert, ArrowLeft, Bug, Lock, Globe, Server, Database, EyeOff, FileCode, Unlock, Wifi, AlertTriangle, Box } from 'lucide-react';

const PublicBlog = () => {
    const navigate = useNavigate();

    const owaspTop10 = [
        {
            id: 1,
            title: "A01:2025-AI & LLM Injection",
            description: "La nueva amenaza n.º 1. Manipulación de Modelos de Lenguaje (Prompt Injection) para eludir filtros de seguridad, filtrar datos sensibles o ejecutar código malicioso a través de IA generativa integrada.",
            icon: Bug,
            color: "text-red-500"
        },
        {
            id: 2,
            title: "A02:2025-Broken Access Control",
            description: "Sigue siendo crítico. Las restricciones sobre lo que los usuarios autenticados pueden hacer no se aplican correctamente, permitiendo a atacantes acceder a datos no autorizados.",
            icon: Unlock,
            color: "text-orange-500"
        },
        {
            id: 3,
            title: "A03:2025-Supply Chain Vulnerabilities",
            description: "Ataques a dependencias de terceros (NPM, PyPI). Un componente comprometido en la cadena de suministro puede infectar toda la aplicación, un vector de ataque masivo en 2025.",
            icon: Box,
            color: "text-amber-500"
        },
        {
            id: 4,
            title: "A04:2025-Cryptographic Failures",
            description: "Exposición de datos sensibles por criptografía débil. Con la computación cuántica en el horizonte, el uso de algoritmos obsoletos es un riesgo inaceptable.",
            icon: Lock,
            color: "text-yellow-500"
        },
        {
            id: 5,
            title: "A05:2025-Insecure Design",
            description: "Falta de 'Security by Design'. Si la arquitectura no contempla controles de seguridad desde el inicio, ningún parche de código podrá solucionarlo completamente.",
            icon: FileCode,
            color: "text-lime-500"
        },
        {
            id: 6,
            title: "A06:2025-Security Misconfiguration",
            description: "Configuraciones predeterminadas inseguras en la nube (AWS, Azure) y servidores. La complejidad de la infraestructura moderna hace que este error sea omnipresente.",
            icon: Server,
            color: "text-green-500"
        },
        {
            id: 7,
            title: "A07:2025-Identification & Authentication Failures",
            description: "Ataques de credenciales, fuerza bruta y gestión de sesiones deficiente. La falta de MFA (Autenticación Multifactor) es la causa principal.",
            icon: ShieldAlert,
            color: "text-cyan-500"
        },
        {
            id: 8,
            title: "A08:2025-Software & Data Integrity Failures",
            description: "Códigos y actualizaciones sin firmar digitalmente. Confiar en fuentes no verificadas permite la inyección de malware en el proceso de CI/CD.",
            icon: Database,
            color: "text-blue-500"
        },
        {
            id: 9,
            title: "A09:2025-Security Logging & Monitoring Failures",
            description: "La 'ceguera' de seguridad. Sin registros adecuados, las brechas no se detectan durante meses, permitiendo a los atacantes persistir en el sistema.",
            icon: EyeOff,
            color: "text-indigo-500"
        },
        {
            id: 10,
            title: "A10:2025-Server-Side Request Forgery (SSRF)",
            description: "Ocurre cuando una aplicación web obtiene recursos remotos sin validar la URL. Crítico en arquitecturas de microservicios y nube.",
            icon: Globe,
            color: "text-purple-500"
        }
    ];

    return (
        <div className="min-h-screen bg-[#020617] text-white font-sans relative overflow-x-hidden">

            {/* Background Effects */}
            <div className="fixed top-0 right-0 w-[50%] h-[50%] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="fixed bottom-0 left-0 w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

            {/* Navbar / Header */}
            <header className="relative z-10 py-6 px-8 flex justify-between items-center max-w-7xl mx-auto">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800 hover:border-cyan-500/50"
                >
                    <ArrowLeft size={18} />
                    <span className="text-sm font-medium">Volver al Inicio</span>
                </button>
                <div className="flex items-center gap-2">
                    <ShieldAlert className="text-cyan-400" size={24} />
                    <span className="text-xl font-bold tracking-wider">SECURE BLOG</span>
                </div>
            </header>

            <main className="relative z-10 max-w-4xl mx-auto px-6 py-12">

                <div className="text-center mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block px-3 py-1 bg-red-900/30 border border-red-500/30 rounded-full text-red-400 text-xs font-bold tracking-widest"
                    >
                        CONOCIMIENTO CRÍTICO
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"
                    >
                        OWASP TOP 10 (2025)
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 text-lg max-w-2xl mx-auto"
                    >
                        Los 10 riesgos de seguridad más críticos en aplicaciones web según el Proyecto Abierto de Seguridad de Aplicaciones Web.
                    </motion.p>
                </div>

                <div className="space-y-6">
                    {owaspTop10.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-[#0f172a]/50 border border-slate-800 hover:border-cyan-500/30 rounded-xl p-6 transition-all hover:shadow-lg hover:shadow-cyan-900/10 group"
                        >
                            <div className="flex items-start gap-4">
                                <div className={`p-3 rounded-lg bg-slate-900 border border-slate-700 group-hover:border-cyan-500/50 transition-colors ${item.color}`}>
                                    <item.icon size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors">
                                        <span className="text-slate-500 mr-2">{index + 1}.</span>
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Footer Message */}
                <div className="mt-20 text-center p-8 bg-gradient-to-r from-cyan-900/10 to-blue-900/10 rounded-2xl border border-cyan-500/10">
                    <AlertTriangle className="mx-auto text-yellow-500 mb-4" size={32} />
                    <h4 className="text-xl font-bold text-white mb-2">¿Tu aplicación está protegida?</h4>
                    <p className="text-slate-400 mb-6">
                        No dejes que tu seguridad sea una ocurrencia tardía. Utiliza TechStore Security para monitorear y proteger tus activos.
                    </p>
                    <button
                        onClick={() => navigate('/register')}
                        className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-colors shadow-lg shadow-cyan-600/20"
                    >
                        Proteger mi App Ahora
                    </button>
                </div>

            </main>

        </div>
    );
};

export default PublicBlog;
