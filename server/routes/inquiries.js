import { Router } from 'express';
import { Inquiry, Vehicle, User } from '../models/index.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';

const router = Router();

// Submit inquiry (client or guest)
router.post('/', optionalAuth, async (req, res) => {
    try {
        const { vehicleId, type, name, email, phone, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'Nombre, correo y mensaje son requeridos' });
        }
        const inquiry = await Inquiry.create({
            userId: req.user?.id || null,
            vehicleId: vehicleId || null,
            type: type || 'contact',
            name, email, phone: phone || '', message,
        });
        res.status(201).json(inquiry);
    } catch (err) {
        res.status(500).json({ error: 'Error al enviar consulta' });
    }
});

// Client: my inquiries
router.get('/mine', authenticate, async (req, res) => {
    try {
        const inquiries = await Inquiry.findAll({
            where: { userId: req.user.id },
            include: [{ model: Vehicle, attributes: ['id', 'title', 'brand', 'model', 'images'] }],
            order: [['createdAt', 'DESC']],
        });
        res.json(inquiries);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener consultas' });
    }
});

// Admin: all inquiries
router.get('/', authenticate, requireRole('admin'), async (req, res) => {
    try {
        const inquiries = await Inquiry.findAll({
            include: [
                { model: Vehicle, attributes: ['id', 'title', 'brand', 'model'] },
                { model: User, attributes: ['id', 'name', 'email'] },
            ],
            order: [['createdAt', 'DESC']],
        });
        res.json(inquiries);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener consultas' });
    }
});

// Admin: update inquiry status
router.patch('/:id', authenticate, requireRole('admin'), async (req, res) => {
    try {
        const inquiry = await Inquiry.findByPk(req.params.id);
        if (!inquiry) return res.status(404).json({ error: 'Consulta no encontrada' });
        await inquiry.update({ status: req.body.status });
        res.json(inquiry);
    } catch (err) {
        res.status(500).json({ error: 'Error al actualizar consulta' });
    }
});

export default router;
