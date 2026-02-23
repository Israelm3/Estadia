const express = require('express');
const multer = require('multer');
const path = require('path');

const router = express.Router();
const { db, bucket } = require('../firebase');
const authMiddleware = require('../middlewares/auth.middleware');

const upload = multer({
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['.docx', '.xlsx', '.pdf'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedTypes.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Tipo de archivo no permitido'));
        }
    }
});

router.post('/', authMiddleware, upload.single('archivo'), async (req, res) => {

    try {
        if (!req.file) {
            return res.status(400).json({ mensaje: "Archivo requerido" });
        }

        const archivo = req.file;
        const nombreDocumento = archivo.originalname;
        const timestamp = Date.now();
        const nombreEnStorage = `documentos/${timestamp}_${nombreDocumento}`;

        const file = bucket.file(nombreEnStorage);

        await file.save(archivo.buffer);

        const docRef = await db.collection('documentos').add({
            nombre: nombreDocumento,
            usuario_creador: req.usuario.id,
            fecha_creacion: new Date(),
            version_actual: 1
        });

        await db.collection('documentos_versiones').add({
            documento_id: docRef.id,
            version: 1,
            path: nombreEnStorage,
            usuario_modifico: req.usuario.id,
            fecha_modificacion: new Date()
        });

        await db.collection('acciones').add({
            usuario: req.usuario.id,
            accion: "CREAR_DOCUMENTO",
            modulo: "DOCUMENTOS",
            resultado: "EXITOSO",
            fecha: new Date()
        });

        res.json({ mensaje: "Documento subido correctamente" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error al subir documento" });
    }
});

module.exports = router;
