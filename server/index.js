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
            console.log('👤 Default users created');
            console.log('   Admin:  admin@carluxury.com / admin123');
            console.log('   Client: carlos@email.com / client123');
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
