const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();
const { db } = require('../firebase');

const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.get('/', authMiddleware, roleMiddleware('ADMIN'), async (req, res) => {

    const snapshot = await db.collection('usuarios').get();
    const usuarios = [];

    snapshot.forEach(doc => {
        usuarios.push({ id: doc.id, ...doc.data() });
    });

    res.json(usuarios);
});

router.post('/', authMiddleware, roleMiddleware('ADMIN'), async (req, res) => {

    try {

        const { nombre, correo, password, rol } = req.body;

        if (!nombre || !correo || !password || !rol) {
            return res.status(400).json({ mensaje: 'Datos incompletos' });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        await db.collection('usuarios').add({
            nombre,
            correo,
            password: passwordHash,
            rol,
            estado: true,
            fechaCreacion: new Date()
        });

        res.json({ mensaje: 'Usuario creado correctamente' });

    } catch (error) {
        console.error("Error al crear usuario:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor' });
    }
});

router.put('/:id', authMiddleware, roleMiddleware('ADMIN'), async (req, res) => {

    const { id } = req.params;
    const { nombre, rol, estado } = req.body;

    await db.collection('usuarios').doc(id).update({
        nombre,
        rol,
        estado
    });

    res.json({ mensaje: 'Usuario actualizado' });
});

router.delete('/:id', authMiddleware, roleMiddleware('ADMIN'), async (req, res) => {

    const { id } = req.params;

    await db.collection('usuarios').doc(id).delete();

    res.json({ mensaje: 'Usuario eliminado' });
});

module.exports = router;
