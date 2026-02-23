router.post('/', authMiddleware, async (req, res) => {

    const { tipoAccion, modulo } = req.body;

    await db.collection('acciones').add({
        usuario: req.usuario.id,
        accion: tipoAccion,
        modulo,
        fecha: new Date(),
        resultado: "EXITOSO"
    });

    res.json({ mensaje: 'Acción registrada' });
});
