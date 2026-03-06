import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { Save, ArrowLeft, Loader, Trash2, Plus, Image as ImageIcon } from 'lucide-react';

const AdminVehicleForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [formData, setFormData] = useState({
        title: '', brand: '', model: '', year: new Date().getFullYear(),
        price: '', mileage: '', transmission: 'Automática', fuelType: 'Gasolina',
        description: '', status: 'available', featured: false, images: ['']
    });

    useEffect(() => {
        if (id) {
            setFetching(true);
            api.get(`/vehicles/${id}`)
                .then(res => setFormData({ ...res.data, images: res.data.images.length ? res.data.images : [''] }))
                .finally(() => setFetching(false));
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    };

    const handleImageChange = (index, value) => {
        const newImages = [...formData.images];
        newImages[index] = value;
        setFormData({ ...formData, images: newImages });
    };

    const addImageField = () => setFormData({ ...formData, images: [...formData.images, ''] });
    const removeImageField = (index) => {
        const newImages = formData.images.filter((_, i) => i !== index);
        setFormData({ ...formData, images: newImages.length ? newImages : [''] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const cleanImages = formData.images.filter(img => img.trim() !== '');
            const payload = { ...formData, images: cleanImages };

            if (id) await api.put(`/vehicles/${id}`, payload);
            else await api.post('/vehicles', payload);

            navigate('/admin/vehicles');
        } catch (err) {
            alert('Error al guardar vehículo: ' + (err.response?.data?.error || err.message));
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="flex-center py-20"><div className="animate-spin text-gold mx-auto" style={{ width: '40px', height: '40px', border: '4px solid', borderTopColor: 'transparent', borderRadius: '50%' }}></div></div>;

    return (
        <div className="section animate-fade">
            <div className="container" style={{ maxWidth: '900px' }}>
                <Link to="/admin/vehicles" className="flex items-center gap-2 text-muted hover:text-gold mb-8 transition-all">
                    <ArrowLeft size={18} /> Volver al Listado
                </Link>

                {/* Form Container */}
                <div className="glass-card" style={{ padding: '3rem' }}>
                    <h2 className="mb-8">{id ? 'Editar' : 'Añadir'} <span className="text-gold">Vehículo</span></h2>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                        {/* Basic Info */}
                        <div className="grid grid-2">
                            <div className="form-group">
                                <label>Título del Anuncio</label>
                                <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="Ej: Porsche 911 Carrera S" />
                            </div>
                            <div className="form-group">
                                <label>Estado</label>
                                <select name="status" value={formData.status} onChange={handleChange}>
                                    <option value="available">Disponible</option>
                                    <option value="sold">Vendido</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-3">
                            <div className="form-group">
                                <label>Marca</label>
                                <input type="text" name="brand" value={formData.brand} onChange={handleChange} required placeholder="Porsche" />
                            </div>
                            <div className="form-group">
                                <label>Modelo</label>
                                <input type="text" name="model" value={formData.model} onChange={handleChange} required placeholder="911" />
                            </div>
                            <div className="form-group">
                                <label>Año</label>
                                <input type="number" name="year" value={formData.year} onChange={handleChange} required />
                            </div>
                        </div>

                        {/* Technical Specs */}
                        <div className="grid grid-4">
                            <div className="form-group">
                                <label>Precio ($)</label>
                                <input type="number" name="price" value={formData.price} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Kilometraje (km)</label>
                                <input type="number" name="mileage" value={formData.mileage} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Transmisión</label>
                                <select name="transmission" value={formData.transmission} onChange={handleChange}>
                                    <option value="Automática">Automática</option>
                                    <option value="Manual">Manual</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Combustible</label>
                                <select name="fuelType" value={formData.fuelType} onChange={handleChange}>
                                    <option value="Gasolina">Gasolina</option>
                                    <option value="Diésel">Diésel</option>
                                    <option value="Eléctrico">Eléctrico</option>
                                    <option value="Híbrido">Híbrido</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Descripción</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} rows="5" placeholder="Detalles sobre el equipamiento, historial, etc."></textarea>
                        </div>

                        <div className="form-group">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} style={{ width: '20px', height: '20px' }} />
                                Vehículo Destacado (Aparecerá en la Home)
                            </label>
                        </div>

                        {/* Gallery Manager */}
                        <div className="glass-card p-6 bg-dark" style={{ background: '#08090b' }}>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="flex items-center gap-2" style={{ fontSize: '1.1rem' }}><ImageIcon size={18} /> Galería de Imágenes</h3>
                                <button type="button" onClick={addImageField} className="text-gold flex items-center gap-1" style={{ background: 'none', border: 'none', fontSize: '0.85rem' }}>
                                    <Plus size={16} /> Añadir URL
                                </button>
                            </div>
                            <div className="flex flex-col gap-3">
                                {formData.images.map((img, index) => (
                                    <div key={index} className="flex gap-2">
                                        <input
                                            type="url"
                                            placeholder="https://ejemplo.com/imagen.jpg"
                                            value={img}
                                            onChange={(e) => handleImageChange(index, e.target.value)}
                                        />
                                        <button type="button" onClick={() => removeImageField(index)} className="text-error p-2" style={{ background: 'none' }}><Trash2 size={18} /></button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ height: '56px', fontSize: '1.1rem', gap: '10px' }} disabled={loading}>
                            {loading ? <Loader className="animate-spin" /> : <Save size={20} />}
                            {id ? 'Actualizar Vehículo' : 'Crear Vehículo'}
                        </button>
                    </form>
                </div>
            </div>
            <style>{`
        .form-group label { display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted); }
      `}</style>
        </div>
    );
};

export default AdminVehicleForm;
