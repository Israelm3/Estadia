const express = require('express');
const router = express.Router();
const { db } = require('../firebase');
const authMiddleware = require('../middlewares/auth.middleware');

router.get('/', authMiddleware, async (req, res) => {

    try {

        const { desde, hasta, modulo, usuario } = req.query;

        let query = db.collection('acciones');

        if (modulo) {
            query = query.where('modulo', '==', modulo);
        }

        if (usuario) {
            query = query.where('usuario', '==', usuario);
        }

        const snapshot = await query.get();

        const resultados = [];

        snapshot.forEach(doc => {
            const data = doc.data();
            const fecha = new Date(data.fecha._seconds * 1000);

            // filtro manual por fecha
            if (desde && fecha < new Date(desde)) return;
            if (hasta && fecha > new Date(hasta)) return;

            resultados.push({
                accion: data.accion,
                modulo: data.modulo,
                resultado: data.resultado,
                usuario: data.usuario,
                fecha: fecha.toLocaleString()
            });
        });

        res.json(resultados);

    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error generando reporte" });
    }

});

module.exports = router;
