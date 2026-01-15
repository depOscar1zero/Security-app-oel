import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Phone, MapPin, Send, MessageCircle, Globe, Shield, Lock } from 'lucide-react';

const Contact = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSent(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white font-sans relative overflow-x-hidden">

            {/* Background Effects */}
            <div className="fixed top-0 left-0 w-[50%] h-[50%] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-[50%] h-[50%] bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none" />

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
                    <MessageCircle className="text-cyan-400" size={24} />
                    <span className="text-xl font-bold tracking-wider">CONTACT US</span>
                </div>
            </header>

            <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-12 items-start opacity-90">

                {/* Contact Info & Visuals */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="md:w-1/2 space-y-8"
                >
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black mb-4">
                            Hablemos de <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                                SEGURIDAD
                            </span>
                        </h1>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            ¿Tienes un proyecto en mente o detectaste una vulnerabilidad?
                            Nuestro equipo de respuesta a incidentes está disponible 24/7.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700 text-cyan-400">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Email Corporativo</h3>
                                <p className="text-slate-400">security@techstore.com</p>
                                <p className="text-slate-500 text-sm">Respuesta en {'<'} 2 horas</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700 text-blue-400">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Línea de Emergencia</h3>
                                <p className="text-slate-400">+1 (555) 019-2834</p>
                                <p className="text-slate-500 text-sm">Soporte Técnico Nivel 3</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700 text-purple-400">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Oficinas Centrales</h3>
                                <p className="text-slate-400">100 Cyber Security Blvd</p>
                                <p className="text-slate-400">Silicon Valley, CA 94025</p>
                            </div>
                        </div>
                    </div>

                    {/* Cyber Map Decoration */}
                    <div className="relative h-64 mt-8 rounded-2xl overflow-hidden border border-slate-700/50 bg-[#0f172a]">
                        <div className="absolute inset-0 opacity-30">
                            {/* Abstract Map Dots */}
                            <div className="absolute top-[30%] left-[20%] w-2 h-2 bg-cyan-500 rounded-full animate-ping" />
                            <div className="absolute top-[60%] left-[70%] w-2 h-2 bg-blue-500 rounded-full animate-ping delay-700" />
                            <Globe className="w-full h-full text-slate-800 stroke-[0.5]" />
                        </div>
                        <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur px-4 py-2 rounded-lg border border-slate-700 text-xs text-cyan-400 flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            Sistemas Operativos
                        </div>
                    </div>

                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="md:w-1/2 w-full"
                >
                    <div className="bg-[#1e293b]/50 backdrop-blur-xl border border-slate-700 p-8 rounded-2xl shadow-2xl relative">
                        {/* Decorative Corner */}
                        <div className="absolute top-0 right-0 p-4">
                            <Shield className="text-slate-800 w-16 h-16 opacity-50 rotate-12" />
                        </div>

                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            Enviar Mensaje Cifrado <Lock size={16} className="text-green-500" />
                        </h2>

                        {isSent ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-green-500/10 border border-green-500/30 rounded-xl p-8 text-center"
                            >
                                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-green-400">
                                    <Send size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">¡Mensaje Enviado!</h3>
                                <p className="text-slate-300">
                                    Hemos recibido tu solicitud. Nuestro equipo de seguridad te contactará a través de un canal seguro en breve.
                                </p>
                                <button
                                    onClick={() => setIsSent(false)}
                                    className="mt-6 text-cyan-400 hover:text-cyan-300 text-sm font-medium hover:underline"
                                >
                                    Enviar otro mensaje
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Nombre</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Asunto</label>
                                    <select
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors text-slate-300"
                                    >
                                        <option value="" disabled>Selecciona un tema...</option>
                                        <option value="sales">Consultas de Ventas</option>
                                        <option value="support">Soporte Técnico</option>
                                        <option value="security">Reportar Incidente de Seguridad</option>
                                        <option value="other">Otro</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Mensaje</label>
                                    <textarea
                                        name="message"
                                        required
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                                        placeholder="Describe tu solicitud con detalle..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-600/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? 'Encriptando y Enviando...' : <>Enviar Mensaje <Send size={18} /></>}
                                </button>
                            </form>
                        )}
                    </div>
                </motion.div>

            </main>
        </div>
    );
};

export default Contact;
