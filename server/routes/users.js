import { Router } from 'express';
import { User } from '../models/index.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';

const router = Router();

// Admin: list all users
router.get('/', authenticate, requireRole('admin'), async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            order: [['createdAt', 'DESC']],
        });
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener usuarios' });
    }
});

// Admin: update user
router.patch('/:id', authenticate, requireRole('admin'), async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
        const { role, name, phone } = req.body;
        await user.update({ role: role || user.role, name: name || user.name, phone: phone !== undefined ? phone : user.phone });
        const updated = user.toJSON();
        delete updated.password;
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: 'Error al actualizar usuario' });
    }
});

// Admin: delete user
router.delete('/:id', authenticate, requireRole('admin'), async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
        if (user.id === req.user.id) return res.status(400).json({ error: 'No puede eliminarse a sí mismo' });
        await user.destroy();
        res.json({ message: 'Usuario eliminado' });
    } catch (err) {
        res.status(500).json({ error: 'Error al eliminar usuario' });
    }
});

// Auth: update own profile
router.patch('/me', authenticate, async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id);
        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

        const { name, phone, password } = req.body;
        if (name) user.name = name;
        if (phone !== undefined) user.phone = phone;
        if (password) {
            const { default: bcrypt } = await import('bcryptjs');
            user.password = await bcrypt.hash(password, 10);
        }

        await user.save();
        const updated = user.toJSON();
        delete updated.password;
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: 'Error al actualizar perfil' });
    }
});

export default router;
