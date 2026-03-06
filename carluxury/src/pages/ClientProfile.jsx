import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { User, Phone, Lock, Save, Loader, CheckCircle2 } from 'lucide-react';

const ClientProfile = () => {
    const { user, login } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        phone: user?.phone || '',
        password: '',
        confirmPassword: ''
    });
    const [status, setStatus] = useState(''); // 'loading', 'success', 'error'
    const [error, setError] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password && formData.password !== formData.confirmPassword) {
            return setError('Las contraseñas no coinciden');
        }

        setStatus('loading');
        setError('');

        try {
            const { data } = await api.patch('/users/me', formData);
            login(localStorage.getItem('token'), data); // Update context
            setStatus('success');
            setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
            setTimeout(() => setStatus(''), 3000);
        } catch (err) {
            setError(err.response?.data?.error || 'Error al actualizar perfil');
            setStatus('error');
        }
    };

    return (
        <div className="section animate-fade">
            <div className="container" style={{ maxWidth: '600px' }}>
                <h1 className="mb-8" style={{ fontSize: '2.5rem' }}>Mi <span className="text-gold">Perfil</span></h1>

                <div className="glass-card" style={{ padding: '3rem' }}>
                    {status === 'success' && (
                        <div className="flex items-center gap-2 mb-6 p-4" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)', borderRadius: '8px' }}>
                            <CheckCircle2 size={18} /> Perfil actualizado correctamente
                        </div>
                    )}
                    {error && (
                        <div className="flex items-center gap-2 mb-6 p-4" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--error)', borderRadius: '8px' }}>
                            <CheckCircle2 size={18} /> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="form-group">
                            <label className="flex items-center gap-2"><User size={16} className="text-gold" /> Nombre Completo</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                        </div>

                        <div className="form-group">
                            <label className="flex items-center gap-2"><Phone size={16} className="text-gold" /> Teléfono</label>
                            <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
                        </div>

                        <div className="form-group">
                            <label className="flex items-center gap-2">Correo Electrónico (No editable)</label>
                            <input type="email" value={user?.email} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
                        </div>

                        <hr style={{ borderColor: 'var(--border)', margin: '1rem 0' }} />
                        <p className="text-muted" style={{ fontSize: '0.85rem' }}>Cambiar contraseña (Dejar en blanco para mantener la actual)</p>

                        <div className="grid grid-2">
                            <div className="form-group">
                                <label className="flex items-center gap-2"><Lock size={16} className="text-gold" /> Nueva Contraseña</label>
                                <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" />
                            </div>
                            <div className="form-group">
                                <label className="flex items-center gap-2"><Lock size={16} className="text-gold" /> Confirmar</label>
                                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary mt-4" style={{ width: '100%', gap: '10px' }} disabled={status === 'loading'}>
                            {status === 'loading' ? <Loader className="animate-spin" /> : <Save size={18} />}
                            Guardar Cambios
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

export default ClientProfile;
