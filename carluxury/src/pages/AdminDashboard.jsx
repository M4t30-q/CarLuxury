import React, { useState, useEffect } from 'react';
import api from '../api';
import { LayoutDashboard, Car, Users, MessageSquare, TrendingUp, AlertCircle, CheckCircle2, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/stats')
            .then(res => setStats(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex-center py-20"><div className="animate-spin text-gold" style={{ width: '40px', height: '40px', border: '4px solid', borderTopColor: 'transparent', borderRadius: '50%' }}></div></div>;

    return (
        <div className="section animate-fade">
            <div className="container">
                <h1 className="mb-12" style={{ fontSize: '2.5rem' }}>Panel de <span className="text-gold">Administración</span></h1>

                {/* KPI Grid */}
                <div className="grid grid-4 mb-12">
                    <div className="glass-card p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex-center bg-gold-dim" style={{ width: '44px', height: '44px', borderRadius: '10px' }}>
                                <Car className="text-gold" size={24} />
                            </div>
                            <span className="text-success flex items-center gap-1" style={{ fontSize: '0.8rem' }}><TrendingUp size={14} /> +2</span>
                        </div>
                        <h2 style={{ fontSize: '1.75rem' }}>{stats?.totalVehicles || 0}</h2>
                        <p className="text-muted" style={{ fontSize: '0.9rem' }}>Vehículos Totales</p>
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex-center bg-gold-dim" style={{ width: '44px', height: '44px', borderRadius: '10px' }}>
                                <Users className="text-gold" size={24} />
                            </div>
                            <span className="text-success flex items-center gap-1" style={{ fontSize: '0.8rem' }}><TrendingUp size={14} /> +5</span>
                        </div>
                        <h2 style={{ fontSize: '1.75rem' }}>{stats?.totalUsers || 0}</h2>
                        <p className="text-muted" style={{ fontSize: '0.9rem' }}>Usuarios Registrados</p>
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex-center bg-gold-dim" style={{ width: '44px', height: '44px', borderRadius: '10px' }}>
                                <MessageSquare className="text-gold" size={24} />
                            </div>
                            <span className="text-error flex items-center gap-1" style={{ fontSize: '0.8rem' }}><AlertCircle size={14} /> {stats?.pendingInquiries || 0}</span>
                        </div>
                        <h2 style={{ fontSize: '1.75rem' }}>{stats?.totalInquiries || 0}</h2>
                        <p className="text-muted" style={{ fontSize: '0.9rem' }}>Consultas Recibidas</p>
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex-center bg-gold-dim" style={{ width: '44px', height: '44px', borderRadius: '10px' }}>
                                <CheckCircle2 className="text-gold" size={24} />
                            </div>
                        </div>
                        <h2 style={{ fontSize: '1.75rem' }}>{stats?.availableVehicles || 0}</h2>
                        <p className="text-muted" style={{ fontSize: '0.9rem' }}>En Stock</p>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="grid grid-2 mb-12">
                    <div className="glass-card p-8 bg-gold-dim" style={{ border: '1px solid var(--primary)' }}>
                        <h3 className="mb-4">Gestión de Inventario</h3>
                        <p className="text-muted mb-6">Añade nuevos vehículos, actualiza precios o cambia el estado a 'vendido'.</p>
                        <Link to="/admin/vehicles" className="btn btn-primary" style={{ gap: '10px' }}>
                            <Car size={18} /> Gestionar Stock
                        </Link>
                    </div>
                    <div className="glass-card p-8">
                        <h3 className="mb-4">Atención al Cliente</h3>
                        <p className="text-muted mb-6">Revisa y responde a las consultas de compra y financiación de tus clientes.</p>
                        <Link to="/admin/inquiries" className="btn btn-outline" style={{ gap: '10px' }}>
                            <MessageSquare size={18} /> Ver Consultas
                        </Link>
                    </div>
                </div>

                {/* System Activity Placeholder */}
                <div className="glass-card p-8">
                    <h3 className="mb-6 flex items-center gap-2"><Clock size={20} /> Actividad del Sistema</h3>
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between p-4 bg-dark rounded-xl" style={{ background: '#08090b' }}>
                            <div className="flex items-center gap-4">
                                <div className="badge badge-available">NUEVO</div>
                                <span>Nuevo usuario registrado: <b>Julia Smith</b></span>
                            </div>
                            <span className="text-muted" style={{ fontSize: '0.8rem' }}>Hace 10 min</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-dark rounded-xl" style={{ background: '#08090b' }}>
                            <div className="flex items-center gap-4">
                                <div className="badge badge-sold">LOGIN</div>
                                <span>Admin accedió al sistema</span>
                            </div>
                            <span className="text-muted" style={{ fontSize: '0.8rem' }}>Hace 25 min</span>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
        .bg-gold-dim { background: rgba(201, 168, 76, 0.1); }
      `}</style>
        </div>
    );
};

export default AdminDashboard;
