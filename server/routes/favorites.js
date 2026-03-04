import { Router } from 'express';
import { Favorite, Vehicle } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// Get my favorites
router.get('/', authenticate, async (req, res) => {
    try {
        const favorites = await Favorite.findAll({
            where: { userId: req.user.id },
            include: [{ model: Vehicle }],
            order: [['createdAt', 'DESC']],
        });
        res.json(favorites);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener favoritos' });
    }
});

// Add favorite
router.post('/:vehicleId', authenticate, async (req, res) => {
    try {
        const vehicleId = parseInt(req.params.vehicleId);
        const vehicle = await Vehicle.findByPk(vehicleId);
        if (!vehicle) return res.status(404).json({ error: 'Vehículo no encontrado' });

        const existing = await Favorite.findOne({ where: { userId: req.user.id, vehicleId } });
        if (existing) return res.status(409).json({ error: 'Ya está en favoritos' });

        const fav = await Favorite.create({ userId: req.user.id, vehicleId });
        res.status(201).json(fav);
    } catch (err) {
        res.status(500).json({ error: 'Error al agregar favorito' });
    }
});

// Remove favorite
router.delete('/:vehicleId', authenticate, async (req, res) => {
    try {
        const vehicleId = parseInt(req.params.vehicleId);
        const fav = await Favorite.findOne({ where: { userId: req.user.id, vehicleId } });
        if (!fav) return res.status(404).json({ error: 'Favorito no encontrado' });
        await fav.destroy();
        res.json({ message: 'Favorito eliminado' });
    } catch (err) {
        res.status(500).json({ error: 'Error al eliminar favorito' });
    }
});

export default router;
