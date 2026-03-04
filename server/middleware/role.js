export function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: 'Autenticación requerida' });
        }
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'No tiene permisos para esta acción' });
        }
        next();
    };
}
