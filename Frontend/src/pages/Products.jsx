import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axiosConfig';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Plus, ArrowLeft, Package, DollarSign, Image as ImageIcon, AlertCircle, Pencil, Trash2, X } from 'lucide-react';

const Products = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Form state for new/edit product
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        image: null
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null); // ID of product being edited

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products');
            setProducts(response.data.data.products);
        } catch (err) {
            console.error(err);
            setError('Error al cargar productos');
        } finally {
            setLoading(false);
        }
    };

    const handleImageChange = (e) => {
        setFormData({ ...formData, image: e.target.files[0] });
    };

    const resetForm = () => {
        setFormData({ name: '', description: '', price: '', stock: '', image: null });
        setEditingId(null);
        setShowForm(false);
    };

    const handleEditClick = (product) => {
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price,
            stock: product.stock,
            image: null // Start with null, only send if changed
        });
        setEditingId(product.id);
        setShowForm(true);
        // Scroll to form top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDeleteClick = async (id) => {
        if (!window.confirm('¿Estás seguro de que quieres eliminar este producto? Esta acción no se puede deshacer.')) {
            return;
        }

        try {
            await api.delete(`/products/${id}`);
            setProducts(products.filter(p => p.id !== id));
        } catch (err) {
            console.error(err);
            alert('Error al eliminar producto: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const data = new FormData();
        data.append('name', formData.name);
        data.append('description', formData.description);
        data.append('price', formData.price);
        data.append('stock', formData.stock);
        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            if (editingId) {
                // Update existing product
                const response = await api.patch(`/products/${editingId}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                setProducts(products.map(p => p.id === editingId ? response.data.data.product : p));
                alert('Producto actualizado con éxito');
            } else {
                // Create new product
                const response = await api.post('/products', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                setProducts([response.data.data.product, ...products]);
                alert('Producto creado con éxito');
            }
            resetForm();
        } catch (err) {
            console.error(err);
            alert('Error al guardar producto: ' + (err.response?.data?.message || err.message));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white font-sans relative overflow-x-hidden">

            {/* Background Effects */}
            <div className="fixed top-0 right-0 w-[50%] h-[50%] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="fixed bottom-0 left-0 w-[50%] h-[50%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

            {/* Header */}
            <header className="relative z-10 py-6 px-8 flex justify-between items-center max-w-7xl mx-auto">
                <button
                    onClick={() => user ? navigate('/dashboard') : navigate('/')}
                    className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800 hover:border-cyan-500/50"
                >
                    <ArrowLeft size={18} />
                    <span className="text-sm font-medium">Volver al {user ? 'Dashboard' : 'Inicio'}</span>
                </button>
                <div className="flex items-center gap-2">
                    <ShoppingBag className="text-cyan-400" size={24} />
                    <span className="text-xl font-bold tracking-wider">TECH STORE</span>
                </div>
            </header>

            <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">

                {/* Admin Actions */}
                {user && (
                    <div className="mb-10 flex justify-end">
                        <button
                            onClick={() => {
                                if (showForm) resetForm();
                                else setShowForm(true);
                            }}
                            className={`flex items-center gap-2 px-6 py-3 font-bold rounded-lg shadow-lg transition-all ${showForm
                                ? 'bg-slate-700 hover:bg-slate-600 text-slate-200'
                                : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-cyan-600/20'
                                }`}
                        >
                            {showForm ? <><X size={20} /> Cancelar</> : <><Plus size={20} /> Nuevo Producto</>}
                        </button>
                    </div>
                )}

                {/* Create/Edit Product Form */}
                {showForm && user && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mb-12 bg-[#0f172a] border border-slate-700/50 rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl overflow-hidden"
                    >
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            {editingId ? <Pencil className="text-cyan-400" /> : <Package className="text-cyan-400" />}
                            {editingId ? 'Editar Producto' : 'Añadir Nuevo Producto'}
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Nombre del Producto</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors"
                                        placeholder="Ej: Flipper Zero"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Precio ($)</label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Descripción</label>
                                <textarea
                                    required
                                    rows="3"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                                    placeholder="Detalles técnicos del dispositivo..."
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Stock Disponible</label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors"
                                        placeholder="10"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">
                                        {editingId ? 'Actualizar Imagen (Opcional)' : 'Imagen del Producto'}
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="hidden"
                                            id="product-image"
                                        />
                                        <label
                                            htmlFor="product-image"
                                            className="w-full flex items-center justify-center gap-2 bg-slate-900/50 border border-dashed border-slate-600 rounded-lg px-4 py-3 cursor-pointer hover:border-cyan-500 hover:text-cyan-400 transition-all text-slate-400"
                                        >
                                            <ImageIcon size={18} />
                                            {formData.image ? formData.image.name : 'Seleccionar archivo...'}
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-4">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-1 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-600/20 transition-all disabled:opacity-50"
                                >
                                    {isSubmitting ? 'Guardando...' : (editingId ? 'Actualizar Producto' : 'Publicar Producto')}
                                </button>
                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-all"
                                    >
                                        Cancelar Edición
                                    </button>
                                )}
                            </div>
                        </form>
                    </motion.div>
                )}

                {/* Products Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="h-10 w-10 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="bg-[#1e293b]/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all group flex flex-col"
                            >
                                <div className="relative h-48 bg-slate-900 overflow-hidden group-hover:opacity-100">
                                    {product.image ? (
                                        <img
                                            src={`http://localhost:9112/img/products/${product.image}`}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-slate-600">
                                            <ImageIcon size={40} />
                                        </div>
                                    )}
                                    <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700 text-xs font-bold text-cyan-400">
                                        Stock: {product.stock}
                                    </div>

                                    {/* Admin Overlay Actions - Only for Admins */}
                                    {user && user.role === 'admin' && (
                                        <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
                                            <button
                                                onClick={() => handleEditClick(product)}
                                                className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-lg transform hover:scale-110 transition-all"
                                                title="Editar"
                                            >
                                                <Pencil size={20} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(product.id)}
                                                className="p-3 bg-red-600 hover:bg-red-500 text-white rounded-full shadow-lg transform hover:scale-110 transition-all"
                                                title="Eliminar"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{product.name}</h3>
                                    <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-1">
                                        {product.description}
                                    </p>

                                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-700/50">
                                        <div className="flex items-center text-xl font-bold text-white">
                                            <span className="text-cyan-500 mr-1">$</span>
                                            {product.price}
                                        </div>
                                        <button className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-cyan-500 hover:text-white transition-colors">
                                            <ShoppingBag size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {!loading && products.length === 0 && (
                    <div className="text-center py-20 text-slate-500">
                        <AlertCircle className="mx-auto mb-4" size={48} />
                        <p>No hay productos disponibles por el momento.</p>
                    </div>
                )}

            </main>
        </div>
    );
};

export default Products;
