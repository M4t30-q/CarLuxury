import React, { useState, useEffect } from 'react';
import api from '../api';
import { MessageSquare, Calendar, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ClientInquiries = () => {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInquiries();
    }, []);

    const fetchInquiries = async () => {
        try {
            const { data } = await api.get('/inquiries/mine');
            setInquiries(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="section animate-fade">
            <div className="container">
                <h1 className="mb-8" style={{ fontSize: '2.5rem' }}>Mis <span className="text-gold">Consultas</span></h1>

                {loading ? (
                    <div className="flex-center py-20"><div className="animate-spin text-gold" style={{ width: '40px', height: '40px', border: '4px solid', borderTopColor: 'transparent', borderRadius: '50%' }}></div></div>
                ) : inquiries.length > 0 ? (
                    <div className="flex flex-col gap-6">
                        {inquiries.map(inq => (
                            <div key={inq.id} className="glass-card flex flex-col md-row overflow-hidden" style={{ flexDirection: 'row' }}>
                                <div style={{ width: '250px', flexShrink: 0 }}>
                                    <img src={inq.Vehicle?.images?.[0] || 'https://via.placeholder.com/300x200'} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ flex: 1, padding: '2rem' }} className="flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3>{inq.Vehicle?.title || 'Consulta General'}</h3>
                                                <p className="text-muted" style={{ fontSize: '0.85rem' }}>{inq.type === 'purchase' ? 'Interés de Compra' : inq.type === 'financing' ? 'Financiación' : 'Contacto General'}</p>
                                            </div>
                                            <div className={`badge badge-${inq.status === 'pending' ? 'sold' : 'available'}`} style={{ color: inq.status === 'pending' ? '#f59e0b' : 'var(--success)', background: inq.status === 'pending' ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)' }}>
                                                {inq.status === 'pending' ? 'Pendiente de Respuesta' : 'Respondido'}
                                            </div>
                                        </div>
                                        <p className="text-gold mb-4" style={{ fontStyle: 'italic' }}>"{inq.message}"</p>
                                    </div>
                                    <div className="flex justify-between items-center text-muted" style={{ fontSize: '0.85rem' }}>
                                        <span className="flex items-center gap-1"><Calendar size={14} /> Enviado el {new Date(inq.createdAt).toLocaleDateString()}</span>
                                        {inq.vehicleId && (
                                            <Link to={`/vehicles/${inq.vehicleId}`} className="text-gold flex items-center gap-1 hover:gap-2 transition-all">
                                                Ver Coche <ChevronRight size={16} />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center glass-card" style={{ padding: '5rem' }}>
                        <MessageSquare size={64} className="text-muted mb-4 mx-auto" strokeWidth={1} />
                        <h3>No has realizado consultas</h3>
                        <p className="text-muted mt-2">¿Tienes dudas sobre algún vehículo? Envíanos un mensaje desde la página de inventario.</p>
                        <Link to="/inventory" className="btn btn-outline mt-8">Ver Inventario</Link>
                    </div>
                )}
            </div>
            <style>{`
        @media (max-width: 767px) {
          .glass-card { flex-direction: column !important; }
          .glass-card > div { width: 100% !important; }
        }
      `}</style>
        </div>
    );
};

export default ClientInquiries;
