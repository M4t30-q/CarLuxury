import React, { useState, useEffect } from 'react';
import api from '../api';
import { Heart, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ClientFavorites = () => {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFavorites();
    }, []);

    const fetchFavorites = async () => {
        try {
            const { data } = await api.get('/favorites');
            setFavorites(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const removeFavorite = async (vehicleId) => {
        try {
            await api.delete(`/favorites/${vehicleId}`);
            setFavorites(favorites.filter(f => f.vehicleId !== vehicleId));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="section animate-fade">
            <div className="container">
                <h1 className="mb-8" style={{ fontSize: '2.5rem' }}>Mis Vehículos <span className="text-gold">Favoritos</span></h1>

                {loading ? (
                    <div className="flex-center py-20"><div className="animate-spin text-gold" style={{ width: '40px', height: '40px', border: '4px solid', borderTopColor: 'transparent', borderRadius: '50%' }}></div></div>
                ) : favorites.length > 0 ? (
                    <div className="grid grid-3">
                        {favorites.map(fav => (
                            <div key={fav.id} className="glass-card car-card animate-fade">
                                <div style={{ height: '220px', position: 'relative' }}>
                                    <img src={fav.Vehicle?.images?.[0] || 'https://via.placeholder.com/600x400'} alt={fav.Vehicle?.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px 16px 0 0' }} />
                                    <button
                                        onClick={() => removeFavorite(fav.vehicleId)}
                                        className="flex-center"
                                        style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', borderRadius: '50%', width: '36px', height: '36px' }}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                                <div style={{ padding: '1.5rem' }}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 style={{ fontSize: '1.2rem' }}>{fav.Vehicle?.title}</h3>
                                        <span className="text-gold" style={{ fontWeight: 700 }}>${fav.Vehicle?.price.toLocaleString()}</span>
                                    </div>
                                    <div className="flex gap-3 text-muted mb-6" style={{ fontSize: '0.85rem' }}>
                                        <span>{fav.Vehicle?.year}</span>
                                        <span>•</span>
                                        <span>{fav.Vehicle?.transmission}</span>
                                    </div>
                                    <Link to={`/vehicles/${fav.vehicleId}`} className="btn btn-primary" style={{ width: '100%', gap: '8px' }}>
                                        Ver Detalles <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center glass-card" style={{ padding: '5rem' }}>
                        <Heart size={64} className="text-muted mb-4 mx-auto" strokeWidth={1} />
                        <h3>No tienes favoritos aun</h3>
                        <p className="text-muted mt-2">Explora nuestro inventario y guarda los coches que te gusten.</p>
                        <Link to="/inventory" className="btn btn-primary mt-8">Explorar Inventario</Link>
                    </div>
                )}
            </div>
            <style>{`
        .car-card:hover { transform: translateY(-10px); }
      `}</style>
        </div>
    );
};

export default ClientFavorites;
