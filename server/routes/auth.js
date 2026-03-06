import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { authenticate, JWT_SECRET } from '../middleware/auth.js';

const router = Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Nombre, correo y contraseña son requeridos' });
        }
        const exists = await User.findOne({ where: { email } });
        if (exists) {
            return res.status(409).json({ error: 'Este correo ya está registrado' });
        }
        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashed, phone: phone || '', role: 'client' });
        const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone },
        });
    } catch (err) {
        res.status(500).json({ error: 'Error al registrar usuario' });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Correo y contraseña son requeridos' });
        }
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Credenciales incorrectas' });
        }
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            return res.status(401).json({ error: 'Credenciales incorrectas' });
        }
        const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
        res.json({
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone },
        });
    } catch (err) {
        res.status(500).json({ error: 'Error al iniciar sesión' });
    }
});

// Get current user
router.get('/me', authenticate, async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, { attributes: { exclude: ['password'] } });
        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener usuario' });
    }
});

// Guest Login (issues a guest token for demo purposes)
router.post('/guest', async (req, res) => {
    try {
        const token = jwt.sign({ id: 0, email: 'guest@carluxury.com', role: 'guest', name: 'Invitado' }, JWT_SECRET, { expiresIn: '1d' });
        res.json({
            token,
            user: { id: 0, name: 'Invitado', email: 'guest@carluxury.com', role: 'guest', phone: '' },
        });
    } catch (err) {
        res.status(500).json({ error: 'Error al iniciar sesión como invitado' });
    }
});

export default router;
