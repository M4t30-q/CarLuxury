import React from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter } from 'lucide-react';

const ContactPage = () => {
    return (
        <div className="animate-fade">
            <section style={{ background: 'var(--bg-card)', padding: '5rem 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container text-center">
                    <h1 style={{ fontSize: '3.5rem' }}>Estamos para <span className="text-gold">Ayudarte</span></h1>
                    <p className="text-muted mt-4 mx-auto" style={{ maxWidth: '600px' }}>Contacta con nuestro equipo de expertos para recibir asesoramiento personalizado en la adquisición de tu próximo vehículo.</p>
                </div>
            </section>

            <section className="section">
                <div className="container grid grid-2" style={{ alignItems: 'start' }}>
                    <div>
                        <div className="glass-card mb-8" style={{ padding: '3rem' }}>
                            <h3 className="mb-6">Información de Contacto</h3>
                            <div className="flex flex-col gap-6">
                                <div className="flex items-center gap-4">
                                    <div className="flex-center bg-gold-dim" style={{ width: '50px', height: '50px', borderRadius: '12px', flexShrink: 0 }}>
                                        <Mail className="text-gold" />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1rem' }}>Correo Electrónico</h4>
                                        <p className="text-muted">info@carluxury.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="flex-center bg-gold-dim" style={{ width: '50px', height: '50px', borderRadius: '12px', flexShrink: 0 }}>
                                        <Phone className="text-gold" />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1rem' }}>Teléfono</h4>
                                        <p className="text-muted">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="flex-center bg-gold-dim" style={{ width: '50px', height: '50px', borderRadius: '12px', flexShrink: 0 }}>
                                        <MapPin className="text-gold" />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1rem' }}>Ubicación</h4>
                                        <p className="text-muted">Av. de la Lujuria 100, Estocolmo, Suecia</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12">
                                <h4 className="mb-4">Redes Sociales</h4>
                                <div className="flex gap-4">
                                    <a href="#" className="btn-social"><Instagram size={20} /></a>
                                    <a href="#" className="btn-social"><Facebook size={20} /></a>
                                    <a href="#" className="btn-social"><Twitter size={20} /></a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '3rem' }}>
                        <h3 className="mb-6">Envíanos un Mensaje</h3>
                        <form className="flex flex-col gap-4">
                            <div className="grid grid-2">
                                <div className="form-group">
                                    <label>Nombre</label>
                                    <input type="text" placeholder="Tu nombre" />
                                </div>
                                <div className="form-group">
                                    <label>Correo</label>
                                    <input type="email" placeholder="tu@email.com" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Asunto</label>
                                <input type="text" placeholder="Motivo de contacto" />
                            </div>
                            <div className="form-group">
                                <label>Mensaje</label>
                                <textarea rows="6" placeholder="¿En qué podemos ayudarte?"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary mt-4" style={{ gap: '10px' }}>
                                <Send size={18} /> Enviar Mensaje
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <style>{`
        .bg-gold-dim { background: rgba(201, 168, 76, 0.1); }
        .btn-social { width: 44px; height: 44px; border: 1px solid var(--border); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); transition: all 0.3s; }
        .btn-social:hover { border-color: var(--primary); color: var(--gold); background: rgba(201,168,76,0.05); }
        .form-group label { display: block; margin-bottom: 0.5rem; font-size: 0.85rem; color: var(--text-muted); }
      `}</style>
        </div>
    );
};

export default ContactPage;
