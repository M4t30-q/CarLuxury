import React, { useState, useEffect } from 'react';
import api from '../api';
import { Mail, Shield, User, Trash2, Loader, CheckCircle2 } from 'lucide-react';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const { data } = await api.get('/users');
            setUsers(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const updateRole = async (userId, newRole) => {
        try {
            await api.patch(`/users/${userId}`, { role: newRole });
            setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
        } catch (err) {
            console.error(err);
            alert('No se pudo actualizar el rol');
        }
    };

    const deleteUser = async (userId) => {
        if (!window.confirm('¿Eliminar este usuario permanentemente?')) return;
        try {
            await api.delete(`/users/${userId}`);
            setUsers(users.filter(u => u.id !== userId));
        } catch (err) {
            alert(err.response?.data?.error || 'Error al eliminar usuario');
        }
    };

    return (
        <div className="section animate-fade">
            <div className="container">
                <h1 className="mb-12" style={{ fontSize: '2.5rem' }}>Gestión de <span className="text-gold">Usuarios</span></h1>

                <div className="glass-card overflow-hidden">
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                                    <th style={{ padding: '1.5rem' }}>Usuario</th>
                                    <th style={{ padding: '1.5rem' }}>Correo</th>
                                    <th style={{ padding: '1.5rem' }}>Rol</th>
                                    <th style={{ padding: '1.5rem' }}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="text-muted">
                                {loading ? (
                                    <tr><td colSpan="4" className="text-center py-20"><div className="animate-spin text-gold mx-auto" style={{ width: '30px', height: '30px', border: '3px solid', borderTopColor: 'transparent', borderRadius: '50%' }}></div></td></tr>
                                ) : users.map(u => (
                                    <tr key={u.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1.2rem 1.5rem' }}>
                                            <div className="flex items-center gap-3">
                                                <div className="flex-center bg-dark" style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#08090b', color: 'var(--gold)' }}>
                                                    <User size={20} />
                                                </div>
                                                <div>
                                                    <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>{u.name}</div>
                                                    <div style={{ fontSize: '0.75rem' }}>ID: #{u.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '1.5rem' }}>{u.email}</td>
                                        <td style={{ padding: '1.5rem' }}>
                                            <select
                                                value={u.role}
                                                onChange={(e) => updateRole(u.id, e.target.value)}
                                                style={{ padding: '0.2rem 0.5rem', background: 'transparent', borderRadius: '4px', fontSize: '0.9rem' }}
                                            >
                                                <option value="client">Cliente</option>
                                                <option value="admin">Admin</option>
                                            </select>
                                        </td>
                                        <td style={{ padding: '1.5rem' }}>
                                            <button onClick={() => deleteUser(u.id)} className="text-error hover:text-white transition-all" style={{ background: 'none' }}>
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;
