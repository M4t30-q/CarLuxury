import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { Heart, Send, Settings, User as UserIcon, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ClientDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({ favorites: 0, inquiries: 0 });
    const [recentInquiries, setRecentInquiries] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [favs, inqs] = await Promise.all([
                    api.get('/favorites'),
                    api.get('/inquiries/mine')
                ]);
                setStats({ favorites: favs.data.length, inquiries: inqs.data.length });
                setRecentInquiries(inqs.data.slice(0, 3));
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="section animate-fade">
            <div className="container">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h1 style={{ fontSize: '2.5rem' }}>Bienvenido, <span className="text-gold">{user?.name}</span></h1>
                        <p className="text-muted">Gestiona tus vehículos favoritos y consultas desde aquí.</p>
                    </div>
                    <Link to="/dashboard/profile" className="btn btn-outline" style={{ gap: '8px' }}>
                        <Settings size={18} /> Editar Perfil
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-3 mb-12">
                    <Link to="/dashboard/favorites" className="glass-card p-8 flex items-center gap-6 hover:bg-card-hover transition-all">
                        <div className="flex-center bg-gold-dim" style={{ width: '64px', height: '64px', borderRadius: '16px' }}>
                            <Heart className="text-gold" size={32} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '2rem' }}>{stats.favorites}</h2>
                            <p className="text-muted">Favoritos</p>
                        </div>
                    </Link>

                    <Link to="/dashboard/inquiries" className="glass-card p-8 flex items-center gap-6 hover:bg-card-hover transition-all">
                        <div className="flex-center bg-gold-dim" style={{ width: '64px', height: '64px', borderRadius: '16px' }}>
                            <Send className="text-gold" size={32} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '2rem' }}>{stats.inquiries}</h2>
                            <p className="text-muted">Consultas</p>
                        </div>
                    </Link>

                    <div className="glass-card p-8 flex items-center gap-6">
                        <div className="flex-center bg-gold-dim" style={{ width: '64px', height: '64px', borderRadius: '16px' }}>
                            <UserIcon className="text-gold" size={32} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.2rem' }}>Cliente Gold</h2>
                            <p className="text-muted">Estado de Cuenta</p>
                        </div>
                    </div>
                </div>

                {/* Recent Inquiries */}
                <div className="glass-card" style={{ padding: '2.5rem' }}>
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="flex items-center gap-2"><Clock size={20} /> Consultas Recientes</h3>
                        <Link to="/dashboard/inquiries" className="text-gold flex items-center gap-1 hover:gap-2 transition-all">
                            Ver Todas <ChevronRight size={18} />
                        </Link>
                    </div>

                    {recentInquiries.length > 0 ? (
                        <div className="flex flex-col gap-4">
                            {recentInquiries.map(inq => (
                                <div key={inq.id} className="bg-dark p-4 rounded-xl flex justify-between items-center" style={{ background: '#08090b' }}>
                                    <div className="flex items-center gap-4">
                                        <img src={inq.Vehicle?.images?.[0] || 'https://via.placeholder.com/100'} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                                        <div>
                                            <h4 style={{ fontSize: '1rem' }}>{inq.Vehicle?.title || 'Consulta General'}</h4>
                                            <p className="text-muted" style={{ fontSize: '0.85rem' }}>{new Date(inq.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className={`badge badge-${inq.status === 'pending' ? 'sold' : 'available'}`} style={{ color: inq.status === 'pending' ? '#f59e0b' : 'var(--success)', background: inq.status === 'pending' ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)' }}>
                                        {inq.status === 'pending' ? 'Pendiente' : 'Respondido'}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-muted">No has realizado ninguna consulta todavía.</p>
                            <Link to="/inventory" className="text-gold mt-2 inline-block">Explorar inventario</Link>
                        </div>
                    )}
                </div>
            </div>
            <style>{`
        .bg-gold-dim { background: rgba(201, 168, 76, 0.1); }
      `}</style>
        </div>
    );
};

export default ClientDashboard;
