import React, { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Edit, Trash2, Search, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminVehicles = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        try {
            const { data } = await api.get('/vehicles');
            setVehicles(data.vehicles);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const deleteVehicle = async (id) => {
        if (!window.confirm('¿Estás seguro de eliminar este vehículo?')) return;
        try {
            await api.delete(`/vehicles/${id}`);
            setVehicles(vehicles.filter(v => v.id !== id));
        } catch (err) {
            console.error(err);
            alert('Error al eliminar vehículo');
        }
    };

    const filtered = vehicles.filter(v =>
        v.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="section animate-fade">
            <div className="container">
                <div className="flex justify-between items-center mb-8">
                    <h1 style={{ fontSize: '2.5rem' }}>Gestión de <span className="text-gold">Inventario</span></h1>
                    <Link to="/admin/vehicles/new" className="btn btn-primary" style={{ gap: '8px' }}>
                        <Plus size={20} /> Nuevo Vehículo
                    </Link>
                </div>

                <div className="glass-card mb-8">
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                        <div style={{ position: 'relative', maxWidth: '400px' }}>
                            <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                            <input
                                type="text"
                                placeholder="Buscar por marca o modelo..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ paddingLeft: '3rem' }}
                            />
                        </div>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    <th style={{ padding: '1.5rem' }}>Vehículo</th>
                                    <th style={{ padding: '1.5rem' }}>Precio</th>
                                    <th style={{ padding: '1.5rem' }}>Año</th>
                                    <th style={{ padding: '1.5rem' }}>Estado</th>
                                    <th style={{ padding: '1.5rem' }}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="text-muted">
                                {loading ? (
                                    <tr><td colSpan="5" className="text-center py-20"><div className="animate-spin text-gold mx-auto" style={{ width: '30px', height: '30px', border: '3px solid', borderTopColor: 'transparent', borderRadius: '50%' }}></div></td></tr>
                                ) : filtered.length > 0 ? filtered.map(v => (
                                    <tr key={v.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1.2rem 1.5rem' }}>
                                            <div className="flex items-center gap-4">
                                                <div style={{ width: '60px', height: '40px', borderRadius: '6px', overflow: 'hidden', flexShrink: 0 }}>
                                                    <img src={v.images[0] || 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=100&q=80'} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                </div>
                                                <div>
                                                    <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>{v.title}</div>
                                                    <div style={{ fontSize: '0.8rem' }}>{v.brand} {v.model}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '1.5rem' }}>${v.price.toLocaleString()}</td>
                                        <td style={{ padding: '1.5rem' }}>{v.year}</td>
                                        <td style={{ padding: '1.5rem' }}>
                                            <div className={`badge badge-${v.status === 'available' ? 'available' : 'sold'}`}>
                                                {v.status === 'available' ? 'Disponible' : 'Vendido'}
                                            </div>
                                        </td>
                                        <td style={{ padding: '1.5rem' }}>
                                            <div className="flex gap-2">
                                                <Link to={`/admin/vehicles/${v.id}/edit`} className="p-2 hover:text-gold transition-all" title="Editar"><Edit size={18} /></Link>
                                                <button onClick={() => deleteVehicle(v.id)} className="p-2 hover:text-error transition-all" style={{ background: 'none', color: 'inherit' }} title="Eliminar"><Trash2 size={18} /></button>
                                                <Link to={`/vehicles/${v.id}`} className="p-2 hover:text-white transition-all" title="Ver en Web"><ExternalLink size={18} /></Link>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan="5" className="text-center py-20">No se encontraron vehículos.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminVehicles;
