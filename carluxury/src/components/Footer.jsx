import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="section" style={{ background: '#08090b', borderTop: '1px solid var(--border)', paddingBottom: '2rem' }}>
            <div className="container grid grid-4">
                <div className="animate-fade">
                    <div className="flex items-center gap-2 text-gold mb-4">
                        <Car size={32} />
                        <span className="brand-font" style={{ fontSize: '1.5rem' }}>CARLUXURY</span>
                    </div>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                        Tu destino definitivo para vehículos de lujo de alta gama. Pasión por la excelencia y el rendimiento.
                    </p>
                </div>

                <div>
                    <h4 className="mb-4">Navegación</h4>
                    <ul className="flex flex-col gap-2 text-muted">
                        <li><Link to="/" className="hover:text-gold">Inicio</Link></li>
                        <li><Link to="/inventory" className="hover:text-gold">Inventario</Link></li>
                        <li><Link to="/contact" className="hover:text-gold">Contacto</Link></li>
                        <li><Link to="/login" className="hover:text-gold">Área Cliente</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="mb-4">Contacto</h4>
                    <ul className="flex flex-col gap-2 text-muted">
                        <li className="flex items-center gap-2"><Mail size={16} /> info@carluxury.com</li>
                        <li className="flex items-center gap-2"><Phone size={16} /> +1 (555) 123-4567</li>
                        <li className="text-muted">Av. de la Lujuria 100, Estocolmo</li>
                    </ul>
                </div>

                <div>
                    <h4 className="mb-4">Síguenos</h4>
                    <div className="flex gap-4">
                        <a href="#" className="text-gold hover:text-white"><Facebook /></a>
                        <a href="#" className="text-gold hover:text-white"><Instagram /></a>
                        <a href="#" className="text-gold hover:text-white"><Twitter /></a>
                    </div>
                    <div className="mt-8">
                        <p className="text-muted" style={{ fontSize: '0.8rem' }}>&copy; 2024 CarLuxury. Todos los derechos reservados.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
