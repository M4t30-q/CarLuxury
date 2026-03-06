import React, { useState, useEffect } from 'react';
import api from '../api';
import { Mail, Phone, MessageSquare, Clock, CheckCircle, Info, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminInquiries = () => {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInquiries();
    }, []);

    const fetchInquiries = async () => {
        try {
            const { data } = await api.get('/inquiries');
            setInquiries(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await api.patch(`/inquiries/${id}`, { status });
            setInquiries(inquiries.map(inq => inq.id === id ? { ...inq, status } : inq));
        } catch (err) {
            console.error(err);
            alert('Error al actualizar estado');
        }
    };

    return (
        <div className="section animate-fade">
            <div className="container">
                <h1 className="mb-12" style={{ fontSize: '2.5rem' }}>Gestión de <span className="text-gold">Consultas</span></h1>

                <div className="glass-card overflow-hidden">
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                                    <th style={{ padding: '1.5rem' }}>Cliente</th>
                                    <th style={{ padding: '1.5rem' }}>Vehículo</th>
                                    <th style={{ padding: '1.5rem' }}>Mensaje</th>
                                    <th style={{ padding: '1.5rem' }}>Estado</th>
                                    <th style={{ padding: '1.5rem' }}>Fecha</th>
                                </tr>
                            </thead>
                            <tbody className="text-muted">
                                {loading ? (
                                    <tr><td colSpan="5" className="text-center py-20"><div className="animate-spin text-gold mx-auto" style={{ width: '30px', height: '30px', border: '3px solid', borderTopColor: 'transparent', borderRadius: '50%' }}></div></td></tr>
                                ) : inquiries.length > 0 ? inquiries.map(inq => (
                                    <tr key={inq.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1.5rem' }}>
                                            <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>{inq.name}</div>
                                            <div style={{ fontSize: '0.8rem' }} className="flex items-center gap-1"><Mail size={12} /> {inq.email}</div>
                                            {inq.phone && <div style={{ fontSize: '0.8rem' }} className="flex items-center gap-1"><Phone size={12} /> {inq.phone}</div>}
                                        </td>
                                        <td style={{ padding: '1.5rem' }}>
                                            {inq.vehicleId ? (
                                                <Link to={`/vehicles/${inq.vehicleId}`} className="text-gold flex items-center gap-1 hover:underline">
                                                    {inq.Vehicle?.title} <ExternalLink size={14} />
                                                </Link>
                                            ) : <span className="text-italic">Consulta General</span>}
                                        </td>
                                        <td style={{ padding: '1.5rem', maxWidth: '300px' }}>
                                            <div style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{inq.message}</div>
                                        </td>
                                        <td style={{ padding: '1.5rem' }}>
                                            <select
                                                value={inq.status}
                                                onChange={(e) => updateStatus(inq.id, e.target.value)}
                                                style={{
                                                    padding: '0.2rem 0.5rem',
                                                    borderRadius: '6px',
                                                    fontSize: '0.8rem',
                                                    background: inq.status === 'pending' ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)',
                                                    color: inq.status === 'pending' ? '#f59e0b' : 'var(--success)',
                                                    border: 'none',
                                                    fontWeight: 600
                                                }}
                                            >
                                                <option value="pending">Pendiente</option>
                                                <option value="replied">Respondida</option>
                                            </select>
                                        </td>
                                        <td style={{ padding: '1.5rem', fontSize: '0.8rem' }}>
                                            {new Date(inq.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan="5" className="text-center py-20">No hay consultas registradas.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminInquiries;
