import { Router } from 'express';
import { Inquiry } from '../models/index.js';

const router = Router();

// Guest contact form
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'Nombre, correo y mensaje son requeridos' });
        }
        const inquiry = await Inquiry.create({
            type: 'contact',
            name, email, phone: phone || '', message,
        });
        res.status(201).json({ message: 'Mensaje enviado exitosamente', id: inquiry.id });
    } catch (err) {
        res.status(500).json({ error: 'Error al enviar mensaje' });
    }
});

export default router;
