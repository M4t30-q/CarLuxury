import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { LogIn, UserPlus, Mail, Lock, Loader, AlertCircle } from 'lucide-react';

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ email: '', password: '', name: '', phone: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const endpoint = isLogin ? '/auth/login' : '/auth/register';
            const { data } = await api.post(endpoint, formData);
            login(data.token, data.user);
            navigate(data.user.role === 'admin' ? '/admin' : '/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Ocurrió un error inesperado');
        } finally {
            setLoading(false);
        }
    };

    const handleGuest = async () => {
        setLoading(true);
        try {
            const { data } = await api.post('/auth/guest');
            login(data.token, data.user);
            navigate('/inventory');
        } catch (err) {
            console.error(err);
            setError('Error al iniciar como invitado');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="section animate-fade" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
            <div className="container" style={{ maxWidth: '450px' }}>
                <div className="glass-card" style={{ padding: '3rem' }}>
                    <div className="text-center mb-8">
                        <h2 style={{ fontSize: '2rem' }}>{isLogin ? 'Bienvenido' : 'Crear Cuenta'}</h2>
                        <p className="text-muted">{isLogin ? 'Accede a tu cuenta exclusiva' : 'Únete a la familia CarLuxury'}</p>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 mb-6 p-4" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--error)', borderRadius: '8px', fontSize: '0.9rem' }}>
                            <AlertCircle size={18} /> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {!isLogin && (
                            <>
                                <div className="form-group">
                                    <label>Nombre Completo</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Juan Pérez" />
                                </div>
                                <div className="form-group">
                                    <label>Teléfono (Opcional)</label>
                                    <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 555 123 4567" />
                                </div>
                            </>
                        )}
                        <div className="form-group">
                            <label>Correo Electrónico</label>
                            <div style={{ position: 'relative' }}>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="cliente@premium.com" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Contraseña</label>
                            <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="••••••••" />
                        </div>

                        <button type="submit" className="btn btn-primary mt-4" disabled={loading} style={{ width: '100%', gap: '10px' }}>
                            {loading ? <Loader className="animate-spin" /> : isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
                            {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-muted">
                        <p style={{ fontSize: '0.9rem' }}>
                            {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
                            <button
                                className="text-gold ml-1"
                                onClick={() => setIsLogin(!isLogin)}
                                style={{ background: 'none', border: 'none', padding: 0, fontWeight: 600 }}
                            >
                                {isLogin ? 'Regístrate' : 'Inicia Sesión'}
                            </button>
                        </p>
                    </div>

                    <div className="mt-6">
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
                            <span style={{ margin: '0 1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>O CONTINUAR COMO</span>
                            <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
                        </div>
                        <button
                            onClick={handleGuest}
                            className="btn btn-outline"
                            style={{ width: '100%', borderStyle: 'dashed' }}
                            disabled={loading}
                        >
                            Explorar como Invitado
                        </button>
                    </div>
                </div>
            </div>
            <style>{`
        .form-group label { display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted); }
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
};

export default LoginPage;
