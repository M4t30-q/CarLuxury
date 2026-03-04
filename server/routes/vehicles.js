import { Router } from 'express';
import { Vehicle } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import { Op } from 'sequelize';

const router = Router();

// Public: list vehicles with filters
router.get('/', async (req, res) => {
    try {
        const { brand, model, yearMin, yearMax, priceMin, priceMax, transmission, fuelType, status, featured, search, limit, offset } = req.query;
        const where = {};

        if (brand) where.brand = brand;
        if (model) where.model = model;
        if (transmission) where.transmission = transmission;
        if (fuelType) where.fuelType = fuelType;
        if (status) where.status = status;
        if (featured === 'true') where.featured = true;

        if (yearMin || yearMax) {
            where.year = {};
            if (yearMin) where.year[Op.gte] = parseInt(yearMin);
            if (yearMax) where.year[Op.lte] = parseInt(yearMax);
        }
        if (priceMin || priceMax) {
            where.price = {};
            if (priceMin) where.price[Op.gte] = parseFloat(priceMin);
            if (priceMax) where.price[Op.lte] = parseFloat(priceMax);
        }
        if (search) {
            where[Op.or] = [
                { title: { [Op.like]: `%${search}%` } },
                { brand: { [Op.like]: `%${search}%` } },
                { model: { [Op.like]: `%${search}%` } },
                { description: { [Op.like]: `%${search}%` } },
            ];
        }

        const vehicles = await Vehicle.findAndCountAll({
            where,
            order: [['createdAt', 'DESC']],
            limit: parseInt(limit) || 50,
            offset: parseInt(offset) || 0,
        });

        res.json({ vehicles: vehicles.rows, total: vehicles.count });
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener vehículos' });
    }
});

// Public: get single vehicle
router.get('/:id', async (req, res) => {
    try {
        const vehicle = await Vehicle.findByPk(req.params.id);
        if (!vehicle) return res.status(404).json({ error: 'Vehículo no encontrado' });
        res.json(vehicle);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener vehículo' });
    }
});

// Admin: create vehicle
router.post('/', authenticate, requireRole('admin'), async (req, res) => {
    try {
        const { title, brand, model, year, price, mileage, transmission, fuelType, description, status, images, featured } = req.body;
        if (!title || !brand || !model || !year || !price) {
            return res.status(400).json({ error: 'Campos obligatorios: título, marca, modelo, año, precio' });
        }
        const vehicle = await Vehicle.create({
            title, brand, model, year, price,
            mileage: mileage || 0,
            transmission: transmission || 'Automática',
            fuelType: fuelType || 'Gasolina',
            description: description || '',
            status: status || 'available',
            images: images || [],
            featured: featured || false,
        });
        res.status(201).json(vehicle);
    } catch (err) {
        res.status(500).json({ error: 'Error al crear vehículo' });
    }
});

// Admin: update vehicle
router.put('/:id', authenticate, requireRole('admin'), async (req, res) => {
    try {
        const vehicle = await Vehicle.findByPk(req.params.id);
        if (!vehicle) return res.status(404).json({ error: 'Vehículo no encontrado' });
        await vehicle.update(req.body);
        res.json(vehicle);
    } catch (err) {
        res.status(500).json({ error: 'Error al actualizar vehículo' });
    }
});

// Admin: delete vehicle
router.delete('/:id', authenticate, requireRole('admin'), async (req, res) => {
    try {
        const vehicle = await Vehicle.findByPk(req.params.id);
        if (!vehicle) return res.status(404).json({ error: 'Vehículo no encontrado' });
        await vehicle.destroy();
        res.json({ message: 'Vehículo eliminado' });
    } catch (err) {
        res.status(500).json({ error: 'Error al eliminar vehículo' });
    }
});

// Public: get unique brands for filter dropdown
router.get('/meta/brands', async (req, res) => {
    try {
        const brands = await Vehicle.findAll({
            attributes: ['brand'],
            group: ['brand'],
            order: [['brand', 'ASC']],
        });
        res.json(brands.map(b => b.brand));
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener marcas' });
    }
});

export default router;
