import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import sequelize from './config/db.js';
import './models/index.js';

import authRoutes from './routes/auth.js';
import vehicleRoutes from './routes/vehicles.js';
import inquiryRoutes from './routes/inquiries.js';
import favoriteRoutes from './routes/favorites.js';
import userRoutes from './routes/users.js';
import contactRoutes from './routes/contact.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/users', userRoutes);
app.use('/api/contact', contactRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// Stats endpoint for admin dashboard
app.get('/api/stats', async (req, res) => {
    try {
        const { User, Vehicle, Inquiry } = await import('./models/index.js');
        const [totalVehicles, availableVehicles, totalUsers, totalInquiries, pendingInquiries] = await Promise.all([
            Vehicle.count(),
            Vehicle.count({ where: { status: 'available' } }),
            User.count(),
            Inquiry.count(),
            Inquiry.count({ where: { status: 'pending' } }),
        ]);
        res.json({ totalVehicles, availableVehicles, totalUsers, totalInquiries, pendingInquiries });
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
});

// Start server
async function start() {
    try {
        await sequelize.sync();
        console.log('🗄️  Database connected');

        // Auto-seed if DB is empty
        const { User } = await import('./models/index.js');
        const count = await User.count();
        if (count === 0) {
            console.log('📦 Empty database detected, running auto-seed...');
            const { default: bcrypt } = await import('bcryptjs');
            const { Vehicle, Inquiry } = await import('./models/index.js');

            const adminPass = await bcrypt.hash('admin123', 10);
            await User.create({ name: 'Administrador', email: 'admin@carluxury.com', password: adminPass, role: 'admin', phone: '+1 (555) 000-0001' });
            const clientPass = await bcrypt.hash('client123', 10);
            await User.create({ name: 'Carlos Mendez', email: 'carlos@email.com', password: clientPass, role: 'client', phone: '+1 (555) 000-0002' });

            // Seed Vehicles
            const vehicles = [
                {
                    title: 'Porsche 911 Carrera S',
                    brand: 'Porsche',
                    model: '911 Carrera S',
                    year: 2023,
                    price: 135000,
                    mileage: 1200,
                    transmission: 'Automática',
                    fuelType: 'Gasolina',
                    description: 'Un icono de la ingeniería alemana. En estado impecable.',
                    status: 'available',
                    featured: true,
                    images: ['https://images.unsplash.com/photo-1503376710383-3461158814ef?auto=format&fit=crop&q=80&w=1200']
                },
                {
                    title: 'Mercedes-Benz G 63 AMG',
                    brand: 'Mercedes-Benz',
                    model: 'G 63 AMG',
                    year: 2022,
                    price: 185000,
                    mileage: 8500,
                    transmission: 'Automática',
                    fuelType: 'Gasolina',
                    description: 'Potencia y lujo sin límites. Edición especial con interior de cuero designo.',
                    status: 'available',
                    featured: true,
                    images: ['https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=1200']
                },
                {
                    title: 'Audi RS6 Avant',
                    brand: 'Audi',
                    model: 'RS6',
                    year: 2024,
                    price: 142000,
                    mileage: 0,
                    transmission: 'Automática',
                    fuelType: 'Híbrido',
                    description: 'La combinación perfecta entre deportividad y versatilidad familiar.',
                    status: 'available',
                    featured: true,
                    images: ['https://images.unsplash.com/photo-1621359953476-b16bc920406d?auto=format&fit=crop&q=80&w=1200']
                },
                {
                    title: 'BMW M4 Competition',
                    brand: 'BMW',
                    model: 'M4',
                    year: 2023,
                    price: 98000,
                    mileage: 4300,
                    transmission: 'Automática',
                    fuelType: 'Gasolina',
                    description: 'Diseño agresivo y rendimiento purista. Paquete de carbono completo.',
                    status: 'available',
                    featured: false,
                    images: ['https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=1200']
                },
                {
                    title: 'Range Rover Sport',
                    brand: 'Land Rover',
                    model: 'Sport HSE',
                    year: 2023,
                    price: 115000,
                    mileage: 2100,
                    transmission: 'Automática',
                    fuelType: 'Diésel',
                    description: 'Elegancia todoterreno. Techo panorámico y suspensión neumática.',
                    status: 'available',
                    featured: false,
                    images: ['https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80&w=1200']
                },
                {
                    title: 'Tesla Model S Plaid',
                    brand: 'Tesla',
                    model: 'Model S Plaid',
                    year: 2024,
                    price: 105000,
                    mileage: 0,
                    transmission: 'Automática',
                    fuelType: 'Eléctrico',
                    description: 'El futuro es hoy. 1020 caballos de potencia eléctrica pura.',
                    status: 'available',
                    featured: true,
                    images: ['https://images.unsplash.com/photo-1617788138017-80ad42243c59?auto=format&fit=crop&q=80&w=1200']
                },
                {
                    title: 'Lamborghini Urus',
                    brand: 'Lamborghini',
                    model: 'Urus',
                    year: 2022,
                    price: 265000,
                    mileage: 12000,
                    transmission: 'Automática',
                    fuelType: 'Gasolina',
                    description: 'El Super SUV definitivo. Color Giallo Auge original.',
                    status: 'available',
                    featured: true,
                    images: ['https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1200']
                },
                {
                    title: 'Ferrari Roma',
                    brand: 'Ferrari',
                    model: 'Roma',
                    year: 2023,
                    price: 245000,
                    mileage: 500,
                    transmission: 'Automática',
                    fuelType: 'Gasolina',
                    description: 'La Nuova Dolce Vita. Un GT sofisticado y potente.',
                    status: 'available',
                    featured: false,
                    images: ['https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1200']
                }
            ];

            for (const v of vehicles) {
                await Vehicle.create(v);
            }

            console.log('👤 Default users created');
            console.log('   Admin:  admin@carluxury.com / admin123');
            console.log('   Client: carlos@email.com / client123');
            console.log('🚗 Inventory seeded with premium vehicles');
        }

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
}

start();
