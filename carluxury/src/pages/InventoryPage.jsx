import React, { useState, useEffect } from 'react';
import api from '../api';
import { Search, Filter, SlidersHorizontal, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const InventoryPage = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [brands, setBrands] = useState([]);
    const [filters, setFilters] = useState({
        brand: '',
        priceMin: '',
        priceMax: '',
        transmission: '',
        fuelType: '',
        search: ''
    });
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        fetchVehicles();
        api.get('/vehicles/meta/brands').then(res => setBrands(res.data));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchVehicles = async (currentFilters = filters) => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            Object.keys(currentFilters).forEach(key => {
                if (currentFilters[key]) params.append(key, currentFilters[key]);
            });
            const { data } = await api.get(`/vehicles?${params.toString()}`);
            setVehicles(data.vehicles);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (e) => {
        const newFilters = { ...filters, [e.target.name]: e.target.value };
        setFilters(newFilters);
    };

    const applyFilters = (e) => {
        e?.preventDefault();
        fetchVehicles();
        setShowFilters(false);
    };

    const resetFilters = () => {
        const defaultFilters = { brand: '', priceMin: '', priceMax: '', transmission: '', fuelType: '', search: '' };
        setFilters(defaultFilters);
        fetchVehicles(defaultFilters);
    };

    return (
        <div className="animate-fade">
            {/* Page Header */}
            <section style={{ background: 'var(--bg-card)', padding: '4rem 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Nuestro <span className="text-gold">Inventario</span></h1>
                    <p className="text-muted">Explora nuestra colección curada de vehículos de prestigio.</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="flex flex-col md-row gap-8" style={{ display: 'flex', flexDirection: 'column' }}>

                        {/* Search & Mobile Filter Toggle */}
                        <div className="flex gap-4">
                            <div style={{ flex: 1, position: 'relative' }}>
                                <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
                                <input
                                    type="text"
                                    name="search"
                                    placeholder="Buscar por marca, modelo..."
                                    value={filters.search}
                                    onChange={handleFilterChange}
                                    onKeyDown={(e) => e.key === 'Enter' && applyFilters()}
                                    style={{ paddingLeft: '3rem' }}
                                />
                            </div>
                            <button onClick={() => setShowFilters(!showFilters)} className="btn btn-outline" style={{ gap: '8px' }}>
                                <SlidersHorizontal size={20} /> <span className="hide-sm">Filtros</span>
                            </button>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem', flexDirection: 'row' }} className="inventory-layout">
                            {/* Sidebar Filters (Desktop) */}
                            <aside className="filters-sidebar glass-card" style={{ width: '300px', height: 'fit-content', padding: '2rem', position: 'sticky', top: '100px' }}>
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="flex items-center gap-2"><Filter size={20} /> Filtros</h3>
                                    <button onClick={resetFilters} className="text-gold" style={{ background: 'none', border: 'none', fontSize: '0.8rem' }}>Limpiar</button>
                                </div>

                                <div className="flex flex-col gap-6">
                                    <div className="form-group">
                                        <label>Marca</label>
                                        <select name="brand" value={filters.brand} onChange={handleFilterChange}>
                                            <option value="">Todas las marcas</option>
                                            {brands.map(b => <option key={b} value={b}>{b}</option>)}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Precio Máximo</label>
                                        <select name="priceMax" value={filters.priceMax} onChange={handleFilterChange}>
                                            <option value="">Sin límite</option>
                                            <option value="50000">$50,000</option>
                                            <option value="100000">$100,000</option>
                                            <option value="150000">$150,000</option>
                                            <option value="250000">$250,000</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Transmisión</label>
                                        <select name="transmission" value={filters.transmission} onChange={handleFilterChange}>
                                            <option value="">Cualquiera</option>
                                            <option value="Automática">Automática</option>
                                            <option value="Manual">Manual</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Combustible</label>
                                        <select name="fuelType" value={filters.fuelType} onChange={handleFilterChange}>
                                            <option value="">Cualquiera</option>
                                            <option value="Gasolina">Gasolina</option>
                                            <option value="Diésel">Diésel</option>
                                            <option value="Eléctrico">Eléctrico</option>
                                            <option value="Híbrido">Híbrido</option>
                                        </select>
                                    </div>

                                    <button onClick={applyFilters} className="btn btn-primary" style={{ width: '100%' }}>Aplicar Filtros</button>
                                </div>
                            </aside>

                            {/* Grid */}
                            <div style={{ flex: 1 }}>
                                <div className="flex justify-between items-center mb-6">
                                    <p className="text-muted">{vehicles.length} vehículos encontrados</p>
                                </div>

                                {loading ? (
                                    <div className="flex-center" style={{ height: '400px' }}>
                                        <div className="animate-spin text-gold" style={{ width: '40px', height: '40px', border: '4px solid', borderTopColor: 'transparent', borderRadius: '50%' }}></div>
                                    </div>
                                ) : vehicles.length > 0 ? (
                                    <div className="grid grid-2">
                                        {vehicles.map(car => (
                                            <div className="glass-card car-card animate-fade" style={{ overflow: 'hidden' }}>
                                                <div style={{ height: '220px', position: 'relative' }}>
                                                    <a href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(car.brand + ' ' + car.model)}`} target="_blank" rel="noopener noreferrer" title="Ver imágenes en Google">
                                                        <img src={car.images[0] || 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&q=80'} alt={car.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px 16px 0 0' }} />
                                                    </a>
                                                </div>
                                                <Link to={`/vehicles/${car.id}`} style={{ display: 'block', padding: '1.5rem' }}>
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h3 style={{ fontSize: '1.2rem' }}>{car.title}</h3>
                                                        <span className="text-gold" style={{ fontWeight: 700 }}>${car.price.toLocaleString()}</span>
                                                    </div>
                                                    <div className="flex gap-3 text-muted" style={{ fontSize: '0.8rem' }}>
                                                        <span>{car.year}</span>
                                                        <span>•</span>
                                                        <span>{car.transmission}</span>
                                                        <span>•</span>
                                                        <span>{car.mileage.toLocaleString()} km</span>
                                                    </div>
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center glass-card" style={{ padding: '4rem' }}>
                                        <h3 className="text-muted">No se encontraron vehículos con estos criterios.</h3>
                                        <button onClick={resetFilters} className="text-gold mt-4">Ver todo el inventario</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
        .form-group label { display: block; margin-bottom: 0.5rem; font-size: 0.85rem; color: var(--text-muted); }
        .inventory-layout { display: flex; flex-direction: row; }
        @media (max-width: 1023px) {
            .filters-sidebar { display: none; }
            .inventory-layout { flex-direction: column; }
        }
        .hide-sm { display: inline; }
        @media (max-width: 640px) { .hide-sm { display: none; } }
      `}</style>
        </div>
    );
};

export default InventoryPage;
