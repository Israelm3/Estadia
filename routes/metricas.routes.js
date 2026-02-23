const express = require('express');
const router = express.Router();
const { db } = require('../firebase');
const authMiddleware = require('../middlewares/auth.middleware');

router.get('/', authMiddleware, async (req, res) => {
    try {

        const snapshot = await db.collection('acciones').get();

        let total = 0;
        let exitosos = 0;
        let fallidos = 0;

        const porModulo = {};
        const porDia = {};

        snapshot.forEach(doc => {
            const data = doc.data();
            total++;

            if (data.resultado === "EXITOSO") exitosos++;
            if (data.resultado === "FALLIDO") fallidos++;

            // Conteo por módulo
            porModulo[data.modulo] = (porModulo[data.modulo] || 0) + 1;

            // Conteo por día
            const fecha = new Date(data.fecha._seconds * 1000);
            const dia = fecha.toISOString().split('T')[0];

            porDia[dia] = (porDia[dia] || 0) + 1;
        });

        res.json({
            total,
            exitosos,
            fallidos,
            porModulo,
            porDia
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error obteniendo métricas" });
    }
});

module.exports = router;
