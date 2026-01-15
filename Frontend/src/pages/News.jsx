import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertTriangle, Shield, TrendingUp, Bug, Lock, Server, Globe } from 'lucide-react';

const News = () => {
    const navigate = useNavigate();

    const threats2025 = [
        {
            title: "Ransomware 3.0: Extorsión Pura",
            description: "El cifrado de datos ya no es necesario. Los atacantes ahora exfiltran datos críticos y amenazan con publicarlos (RaaS). Incidentes aumentaron un 44% en infraestructura crítica.",
            icon: Lock,
            color: "text-red-500",
            bg: "bg-red-500/10"
        },
        {
            title: "IA Armada & Deepfakes",
            description: "Campañas de phishing generadas por IA son ahora indistinguibles de comunicaciones humanas. Uso de Deepfakes en tiempo real para burlar verificaciones biométricas.",
            icon: TrendingUp,
            color: "text-purple-500",
            bg: "bg-purple-500/10"
        },
        {
            title: "Crisis de Cadena de Suministro",
            description: "Ataques a librerías Open Source (NPM, PyPI) se han duplicado. Los desarrolladores son el nuevo vector de entrada principal para corporaciones.",
            icon: Globe,
            color: "text-orange-500",
            bg: "bg-orange-500/10"
        }
    ];

    const cves2025 = [
        {
            id: "CVE-2025-55182",
            name: "React2Shell",
            severity: "CRITICAL (9.8)",
            description: "Ejecución Remota de Código (RCE) en React Server Components (RSC) afectando Next.js versiones recientes. Permite acceso total al servidor sin autenticación.",
            tech: "React / Next.js"
        },
        {
            id: "CVE-2025-64446",
            name: "FortiWeb Bypass",
            severity: "CRITICAL (9.9)",
            description: "Bypass de autenticación en firewalls Fortinet FortiWeb. Atacantes pueden administrar el firewall remotamente sin credenciales.",
            tech: "Fortinet"
        },
        {
            id: "CVE-2025-10035",
            name: "GoAnywhere Injection",
            severity: "HIGH (8.8)",
            description: "Inyección de comandos en herramientas de transferencia de archivos MFT. Utilizado masivamente por grupos de ransomware como LockBit 4.0.",
            tech: "GoAnywhere MFT"
        },
        {
            id: "CVE-2025-29927",
            name: "Next.js Middleware Bypass",
            severity: "HIGH (8.2)",
            description: "Fallo lógico en el middleware de Next.js permite saltarse comprobaciones de autorización en rutas dinámicas específicas.",
            tech: "Next.js"
        }
    ];

    return (
        <div className="min-h-screen bg-[#020617] text-white font-sans relative overflow-x-hidden">

            {/* Background Effects */}
            <div className="fixed top-0 left-0 w-[60%] h-[60%] bg-blue-900/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-[60%] h-[60%] bg-cyan-900/10 blur-[150px] rounded-full pointer-events-none" />

            {/* Header */}
            <header className="relative z-10 py-6 px-8 flex justify-between items-center max-w-7xl mx-auto">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800 hover:border-cyan-500/50"
                >
                    <ArrowLeft size={18} />
                    <span className="text-sm font-medium">Volver</span>
                </button>
                <div className="flex items-center gap-2">
                    <Shield className="text-red-500" size={24} />
                    <span className="text-xl font-bold tracking-wider">THREAT INTEL</span>
                </div>
            </header>

            <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">

                {/* Hero Report Summary */}
                <div className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight">
                            GLOBAL THREAT <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600">
                                REPORT 2025
                            </span>
                        </h1>
                        <p className="text-slate-400 text-xl max-w-3xl mx-auto">
                            Panorama de amenazas para el año fiscal 2025. El volumen de nuevos CVEs ha superado los <span className="text-cyan-400 font-bold">50,000 registros</span>, marcando un récord histórico.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {threats2025.map((threat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-[#0f172a]/50 border border-slate-800 p-8 rounded-2xl hover:border-slate-600 transition-all"
                            >
                                <div className={`${threat.bg} ${threat.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6`}>
                                    <threat.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{threat.title}</h3>
                                <p className="text-slate-400 leading-relaxed text-sm">
                                    {threat.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CVE Grid */}
                <div>
                    <div className="flex items-center gap-4 mb-8">
                        <Bug className="text-red-500" size={32} />
                        <h2 className="text-3xl font-bold">Últimos CVEs Críticos (2025)</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                        {cves2025.map((cve, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="bg-[#1e293b]/30 border border-slate-700/50 rounded-xl overflow-hidden hover:border-red-500/50 transition-colors group"
                            >
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="inline-block px-2 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded mb-2">
                                                {cve.id}
                                            </span>
                                            <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">
                                                {cve.name}
                                            </h3>
                                        </div>
                                        <div className="text-right">
                                            <span className="block text-red-500 font-bold text-sm">{cve.severity}</span>
                                            <span className="text-slate-500 text-xs">{cve.tech}</span>
                                        </div>
                                    </div>
                                    <p className="text-slate-400 text-sm">
                                        {cve.description}
                                    </p>
                                </div>
                                <div className="bg-slate-900/50 px-6 py-3 border-t border-slate-700/50 flex justify-between items-center text-xs text-slate-500">
                                    <span>Publicado: Ene 2025</span>
                                    <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors">
                                        Ver Detalles Técnico <ArrowLeft className="rotate-180" size={12} />
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Footer Alert */}
                <div className="mt-20 p-8 rounded-2xl bg-gradient-to-r from-red-900/20 to-orange-900/20 border border-red-500/20 text-center">
                    <AlertTriangle className="mx-auto text-red-500 mb-4" size={32} />
                    <h4 className="text-2xl font-bold text-white mb-2">¿Tu infraestructura está protegida contra estos CVEs?</h4>
                    <p className="text-slate-400 mb-6">
                        Nuestro dashboard te notifica instantáneamente si alguno de tus activos está comprometido.
                    </p>
                    <button
                        onClick={() => navigate('/register')}
                        className="px-8 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg transition-colors shadow-lg shadow-red-600/20"
                    >
                        Auditar mis Sistemas Ahora
                    </button>
                </div>

            </main>
        </div>
    );
};

export default News;
