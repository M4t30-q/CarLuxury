import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Car, User, LogOut, ChevronDown } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="glass-card" style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
            borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none'
        }}>
            <div className="container flex justify-between items-center" style={{ height: '70px' }}>
                <Link to="/" className="flex items-center gap-2 text-gold">
                    <Car size={32} />
                    <span className="brand-font" style={{ fontSize: '1.5rem' }}>CARLUXURY</span>
                </Link>

                {/* Desktop Links */}
                <div className="desktop-menu items-center" style={{ gap: '2rem' }}>
                    <Link to="/" className="nav-link">Inicio</Link>
                    <Link to="/inventory" className="nav-link">Inventario</Link>
                    <Link to="/contact" className="nav-link">Contacto</Link>

                    {user ? (
                        <div className="flex items-center gap-4">
                            {isAdmin() ? (
                                <Link to="/admin" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>Panel Admin</Link>
                            ) : (
                                <Link to="/dashboard" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>Mi Cuenta</Link>
                            )}
                            <button onClick={handleLogout} className="text-muted hover:text-white flex items-center gap-1">
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.2rem' }}>Entrar</Link>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle text-gold" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="mobile-menu animate-fade" style={{ background: 'var(--bg-card)', padding: '1.5rem', borderTop: '1px solid var(--border)' }}>
                    <div className="flex flex-col gap-4">
                        <Link to="/" onClick={() => setIsOpen(false)}>Inicio</Link>
                        <Link to="/inventory" onClick={() => setIsOpen(false)}>Inventario</Link>
                        <Link to="/contact" onClick={() => setIsOpen(false)}>Contacto</Link>
                        <hr style={{ borderColor: 'var(--border)' }} />
                        {user ? (
                            <>
                                <Link to={isAdmin() ? "/admin" : "/dashboard"} onClick={() => setIsOpen(false)}>
                                    {isAdmin() ? "Administración" : "Mi Panel"}
                                </Link>
                                <button onClick={handleLogout} className="text-error flex items-center gap-2">
                                    <LogOut size={18} /> Cerrar Sesión
                                </button>
                            </>
                        ) : (
                            <Link to="/login" className="btn btn-primary" onClick={() => setIsOpen(false)}>Iniciar Sesión</Link>
                        )}
                    </div>
                </div>
            )}

            <style>{`
        .nav-link { font-weight: 500; color: var(--text-muted); transition: var(--transition); letter-spacing: 0.5px; }
        .nav-link:hover { color: var(--primary); }
        .desktop-menu { display: none; }
        .mobile-toggle { display: flex; background: none; border: none; cursor: pointer; align-items: center; justify-content: center; }
        .mobile-menu { display: block; }
        
        @media (min-width: 768px) { 
            .mobile-toggle { display: none; }
            .mobile-menu { display: none; }
            .desktop-menu { display: flex; } 
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
