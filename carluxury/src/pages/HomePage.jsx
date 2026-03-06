import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { ArrowRight, ChevronRight, Star, Shield, Zap } from 'lucide-react';

const HomePage = () => {
    const [featured, setFeatured] = useState([]);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        api.get('/vehicles?featured=true&limit=3').then(res => setFeatured(res.data.vehicles));
        api.get('/health').then(() => {
            // Real stats would come from a /stats endpoint if we had one, 
            // using mock data for now or fetching from a conceptual endpoint
            setStats({ inventory: '24+', customers: '500+', years: '15' });
        });
    }, []);

    return (
        <div className="animate-fade">
            {/* Hero Section */}
            <section className="hero" style={{
                height: '90vh',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1920&auto=format&fit=crop") center/cover'
            }}>
                <div className="container">
                    <div style={{ maxWidth: '700px' }}>
                        <span className="text-gold" style={{ letterSpacing: '4px', fontSize: '0.9rem', fontWeight: 600, display: 'block', marginBottom: '1.5rem', textTransform: 'uppercase' }}>REFINAMIENTO SIN LÍMITES</span>
                        <h1 style={{ fontSize: 'clamp(3rem, 7vw, 5rem)', lineHeight: 1.05, marginBottom: '2rem' }}>
                            Define tu camino con <br /><span className="text-gradient">Excelencia.</span>
                        </h1>
                        <p className="text-muted" style={{ fontSize: '1.25rem', marginBottom: '3rem' }}>
                            Descubre nuestra exclusiva colección de vehículos de alta gama. Rendimiento insuperable y sofisticación en cada detalle.
                        </p>
                        <div className="flex gap-4">
                            <Link to="/inventory" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
                                Ver Inventario <ArrowRight size={20} style={{ marginLeft: '10px' }} />
                            </Link>
                            <Link to="/contact" className="btn btn-outline" style={{ padding: '1rem 2rem', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
                                Contactar Ahora
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <div style={{ background: 'var(--bg-dark)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '3rem 0' }}>
                <div className="container grid grid-3 text-center">
                    <div className="stat-item">
                        <h2 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>{stats?.inventory || '24+'}</h2>
                        <p className="text-muted" style={{ fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem' }}>Vehículos Disponibles</p>
                    </div>
                    <div className="stat-item" style={{ borderLeft: '1px solid var(--border)', borderRight: '1px solid var(--border)' }}>
                        <h2 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>{stats?.customers || '500+'}</h2>
                        <p className="text-muted" style={{ fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem' }}>Clientes Satisfechos</p>
                    </div>
                    <div className="stat-item">
                        <h2 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>{stats?.years || '15'}</h2>
                        <p className="text-muted" style={{ fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem' }}>Años de Experiencia</p>
                    </div>
                </div>
            </div>

            {/* Featured Vehicles */}
            <section className="section">
                <div className="container">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 style={{ fontSize: '2.5rem' }}>Vehículos <span className="text-gold">Destacados</span></h2>
                            <p className="text-muted">Seleccionados por nuestro equipo de expertos.</p>
                        </div>
                        <Link to="/inventory" className="text-gold flex items-center gap-1 hover:gap-2 transition-all">
                            Ver Todos <ChevronRight size={20} />
                        </Link>
                    </div>

                    <div className="grid grid-3">
                        {featured.map(car => (
                            <div key={car.id} className="glass-card car-card animate-fade">
                                <div style={{ height: '250px', position: 'relative' }}>
                                    <a href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(car.brand + ' ' + car.model)}`} target="_blank" rel="noopener noreferrer" title="Ver imágenes en Google">
                                        <img src={car.images[0] || 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&q=80'} alt={car.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px 16px 0 0' }} />
                                    </a>
                                    <div className="badge badge-available" style={{ position: 'absolute', top: '20px', right: '20px', pointerEvents: 'none' }}>Disponible</div>
                                </div>
                                <div style={{ padding: '1.5rem' }}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 style={{ fontSize: '1.25rem' }}>{car.title}</h3>
                                        <span className="text-gold" style={{ fontWeight: 700 }}>${car.price.toLocaleString()}</span>
                                    </div>
                                    <div className="flex gap-4 text-muted mb-6" style={{ fontSize: '0.85rem' }}>
                                        <span>{car.year}</span>
                                        <span>•</span>
                                        <span>{car.transmission}</span>
                                        <span>•</span>
                                        <span>{car.fuelType}</span>
                                    </div>
                                    <Link to={`/vehicles/${car.id}`} className="btn btn-outline" style={{ width: '100%' }}>
                                        Detalles
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section" style={{ background: 'var(--bg-dark)' }}>
                <div className="container grid grid-3">
                    <div className="text-center feature-box">
                        <div className="flex-center icon-circle">
                            <Shield className="text-gold" size={32} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Garantía Premium</h3>
                        <p className="text-muted">Todos nuestros vehículos pasan por una minuciosa inspección mecánica y estética de 150 puntos.</p>
                    </div>
                    <div className="text-center feature-box">
                        <div className="flex-center icon-circle">
                            <Zap className="text-gold" size={32} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Financia a tu Medida</h3>
                        <p className="text-muted">Ofrecemos opciones de financiamiento personalizadas y ágiles con las mejores entidades bancarias.</p>
                    </div>
                    <div className="text-center feature-box">
                        <div className="flex-center icon-circle">
                            <Star className="text-gold" size={32} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Experiencia VIP</h3>
                        <p className="text-muted">Atención personalizada, discreta y exclusiva. Diseñada para superar las expectativas de clientes exigentes.</p>
                    </div>
                </div>
            </section>

            <style>{`
        .car-card { transition: var(--transition); border: 1px solid var(--border); overflow: hidden; }
        .car-card:hover { transform: translateY(-12px); border-color: var(--primary); box-shadow: 0 20px 40px -10px rgba(0,0,0,0.8), 0 0 20px rgba(212, 175, 55, 0.1); }
        .bg-dark { background: var(--bg-dark); }
        .feature-box { transition: var(--transition); padding: 3rem 2rem; border-radius: 16px; border: 1px solid transparent; }
        .feature-box:hover { background: rgba(255,255,255,0.02); border-color: var(--border); transform: translateY(-5px); }
        .icon-circle { width: 72px; height: 72px; margin: 0 auto 1.5rem; border-radius: 50%; background: linear-gradient(135deg, rgba(212,175,55,0.1) 0%, rgba(212,175,55,0.02) 100%); border: 1px solid rgba(212,175,55,0.2); transition: var(--transition); }
        .feature-box:hover .icon-circle { background: rgba(212,175,55,0.15); border-color: var(--primary); transform: scale(1.05); }
      `}</style>
        </div>
    );
};

export default HomePage;
