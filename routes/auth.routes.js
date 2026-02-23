const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { db } = require('../firebase');

router.post('/login', async (req, res) => {
    try {
        const { correo, password } = req.body;

        const snapshot = await db.collection('usuarios')
            .where('correo', '==', correo)
            .get();

        if (snapshot.empty) {
            await registrarAccion(correo, 'LOGIN', 'Autenticación', 'FALLIDO');
            return res.status(401).json({ mensaje: 'Usuario no encontrado' });
        }

        let usuario;
        snapshot.forEach(doc => usuario = { id: doc.id, ...doc.data() });

        const passwordValida = await bcrypt.compare(password, usuario.password);

        if (!passwordValida || !usuario.estado) {
            await registrarAccion(correo, 'LOGIN', 'Autenticación', 'FALLIDO');
            return res.status(401).json({ mensaje: 'Credenciales incorrectas' });
        }

        const token = jwt.sign(
            { id: usuario.id, rol: usuario.rol },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        await registrarAccion(correo, 'LOGIN', 'Autenticación', 'EXITOSO');

        res.json({
            mensaje: 'Login exitoso',
            token,
            nombre: usuario.nombre,
            rol: usuario.rol
        });

    } catch (error) {
        res.status(500).json({ mensaje: 'Error del servidor' });
    }
});

async function registrarAccion(usuario, accion, modulo, resultado) {
    await db.collection('acciones').add({
        usuario,
        accion,
        modulo,
        resultado,
        fecha: new Date()
    });
}

module.exports = router;
