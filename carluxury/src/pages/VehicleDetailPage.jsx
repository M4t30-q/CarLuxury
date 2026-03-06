import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { ChevronLeft, Heart, Calendar, Gauge, Fuel, Disc, CheckCircle2, Send, Loader, Star } from 'lucide-react';

const VehicleDetailPage = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [vehicle, setVehicle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [mainImage, setMainImage] = useState('');
    const [isFavorite, setIsFavorite] = useState(false);
    const [inquiryStatus, setInquiryStatus] = useState(''); // 'loading', 'success', 'error'
    const [inquiryData, setInquiryData] = useState({ message: '', type: 'purchase' });

    useEffect(() => {
        fetchVehicle();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const fetchVehicle = async () => {
        try {
            const { data } = await api.get(`/vehicles/${id}`);
            setVehicle(data);
            setMainImage(data.images[0] || '');

            if (user) {
                const { data: favs } = await api.get('/favorites');
                setIsFavorite(favs.some(f => f.vehicleId === parseInt(id)));
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const toggleFavorite = async () => {
        if (!user) return alert('Debes iniciar sesión para guardar favoritos');
        try {
            if (isFavorite) {
                await api.delete(`/favorites/${id}`);
                setIsFavorite(false);
            } else {
                await api.post(`/favorites/${id}`);
                setIsFavorite(true);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleInquiry = async (e) => {
        e.preventDefault();
        setInquiryStatus('loading');
        try {
            await api.post('/inquiries', {
                vehicleId: vehicle.id,
                type: inquiryData.type,
                message: inquiryData.message,
                name: user?.name || 'Invitado',
                email: user?.email || 'anon@email.com',
            });
            setInquiryStatus('success');
            setInquiryData({ ...inquiryData, message: '' });
        } catch (err) {
            console.error(err);
            setInquiryStatus('error');
        }
    };

    if (loading) return <div className="flex-center" style={{ height: '80vh' }}><div className="animate-spin text-gold" style={{ width: '40px', height: '40px', border: '4px solid', borderTopColor: 'transparent', borderRadius: '50%' }}></div></div>;
    if (!vehicle) return <div className="container section text-center"><h2>Vehículo no encontrado</h2><Link to="/inventory" className="text-gold">Volver al inventario</Link></div>;

    return (
        <div className="animate-fade pb-20">
            <div className="container mt-8">
                <Link to="/inventory" className="flex items-center gap-2 text-muted hover:text-gold mb-8 transition-all">
                    <ChevronLeft size={20} /> Volver al Inventario
                </Link>

                <div className="grid grid-2" style={{ alignItems: 'start' }}>
                    {/* Gallery */}
                    <div>
                        <div className="glass-card overflow-hidden mb-4" style={{ height: '500px' }}>
                            <a href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(vehicle.brand + ' ' + vehicle.model)}`} target="_blank" rel="noopener noreferrer" title="Ver imágenes en Google" style={{ display: 'block', width: '100%', height: '100%' }}>
                                <img src={mainImage || 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200'} alt={vehicle.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </a>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {vehicle.images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setMainImage(img)}
                                    style={{
                                        width: '100px', height: '70px', flexShrink: 0, padding: 0,
                                        border: mainImage === img ? '2px solid var(--primary)' : '1px solid var(--border)',
                                        borderRadius: '8px', overflow: 'hidden'
                                    }}
                                >
                                    <img src={img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Details & Inquiry */}
                    <div className="flex flex-col gap-8">
                        <div className="glass-card" style={{ padding: '2.5rem' }}>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h1 style={{ fontSize: '2.5rem' }}>{vehicle.title}</h1>
                                    <p className="text-muted">{vehicle.brand} • {vehicle.model}</p>
                                </div>
                                <button
                                    onClick={toggleFavorite}
                                    className="flex-center"
                                    style={{
                                        width: '50px', height: '50px', borderRadius: '50%', background: 'var(--bg-dark)',
                                        color: isFavorite ? 'var(--primary)' : 'var(--text-muted)', border: '1px solid var(--border)'
                                    }}
                                >
                                    <Heart fill={isFavorite ? 'currentColor' : 'none'} size={24} />
                                </button>
                            </div>

                            <h2 className="text-gold" style={{ fontSize: '2rem', marginBottom: '2rem' }}>${vehicle.price.toLocaleString()}</h2>

                            <div className="grid grid-2 bg-dark rounded-xl p-6 mb-8" style={{ background: '#08090b', borderRadius: '12px' }}>
                                <div className="flex items-center gap-3">
                                    <Calendar className="text-gold" size={20} />
                                    <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Año</p><p>{vehicle.year}</p></div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Gauge className="text-gold" size={20} />
                                    <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Kilometraje</p><p>{vehicle.mileage.toLocaleString()} km</p></div>
                                </div>
                                <div className="flex items-center gap-3 mt-4">
                                    <Disc className="text-gold" size={20} />
                                    <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Trasmisión</p><p>{vehicle.transmission}</p></div>
                                </div>
                                <div className="flex items-center gap-3 mt-4">
                                    <Fuel className="text-gold" size={20} />
                                    <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Combustible</p><p>{vehicle.fuelType}</p></div>
                                </div>
                            </div>

                            <h3 className="mb-4">Descripción</h3>
                            <p className="text-muted mb-8">{vehicle.description || 'Este vehículo representa lo mejor de su clase, ofreciendo un equilibrio perfecto entre rendimiento, lujo y tecnología avanzada.'}</p>

                            <div>
                                <h3 className="mb-4">Equipamiento Destacado</h3>
                                <div className="grid grid-2">
                                    <div className="flex items-center gap-2 text-muted" style={{ fontSize: '0.9rem' }}><CheckCircle2 size={16} className="text-gold" /> Sistema de Navegación</div>
                                    <div className="flex items-center gap-2 text-muted" style={{ fontSize: '0.9rem' }}><CheckCircle2 size={16} className="text-gold" /> Asientos de Cuero</div>
                                    <div className="flex items-center gap-2 text-muted" style={{ fontSize: '0.9rem' }}><CheckCircle2 size={16} className="text-gold" /> Techo Panorámico</div>
                                    <div className="flex items-center gap-2 text-muted" style={{ fontSize: '0.9rem' }}><CheckCircle2 size={16} className="text-gold" /> Cámara 360°</div>
                                </div>
                            </div>
                        </div>

                        {/* Inquiry Form Card */}
                        <div className="glass-card" style={{ padding: '2.5rem', border: '1px solid var(--primary)' }}>
                            <h3 className="mb-4 flex items-center gap-3"><Send className="text-gold" size={24} /> Solicitar Información</h3>
                            <p className="text-muted mb-6" style={{ fontSize: '0.9rem' }}>Nuestro equipo de ventas se pondrá en contacto contigo en menos de 24 horas.</p>

                            {inquiryStatus === 'success' ? (
                                <div className="p-6 text-center" style={{ background: 'rgba(16,185,129,0.1)', borderRadius: '12px' }}>
                                    <CheckCircle2 className="text-gold mb-2 mx-auto" size={40} />
                                    <h4>Mensaje Enviado</h4>
                                    <p className="text-muted mt-2">Gracias por tu interés. Te contactaremos pronto.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleInquiry} className="flex flex-col gap-4">
                                    <div className="form-group">
                                        <label>Asunto</label>
                                        <select value={inquiryData.type} onChange={(e) => setInquiryData({ ...inquiryData, type: e.target.value })}>
                                            <option value="purchase">Consulta de Compra</option>
                                            <option value="financing">Solicitud de Financiación</option>
                                            <option value="test-drive">Solicitar Prueba</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Tu Mensaje</label>
                                        <textarea
                                            rows="4"
                                            value={inquiryData.message}
                                            onChange={(e) => setInquiryData({ ...inquiryData, message: e.target.value })}
                                            placeholder="Escribe tus dudas o comentarios aquí..."
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary" style={{ width: '100%', gap: '10px' }} disabled={inquiryStatus === 'loading'}>
                                        {inquiryStatus === 'loading' ? <Loader className="animate-spin" size={20} /> : 'Enviar Consulta'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
        .form-group label { display: block; margin-bottom: 0.5rem; font-size: 0.85rem; color: var(--text-muted); }
      `}</style>
        </div>
    );
};

export default VehicleDetailPage;
