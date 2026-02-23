module.exports = function (rolRequerido) {
    return (req, res, next) => {
        if (req.usuario.rol !== rolRequerido) {
            return res.status(403).json({ mensaje: 'Acceso denegado' });
        }
        next();
    };
};
