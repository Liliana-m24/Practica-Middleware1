const express           = require('express');
const router            = express.Router();
const { validarBusqueda, validarRegistro } = require('../middleware/validar');
const asistenciaModel   = require('../models/asistenciaModel');

router.get('/stats', async (req, res) => {
    try {
        const data = await asistenciaModel.stats(req.query.fecha);
        res.json({ success: true, data });
    } catch (err) {
        console.error('[ROUTE asistencia] GET /stats', err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

router.get('/', validarBusqueda, async (req, res) => {
    try {
        const { fecha, nombre } = req.query;
        const data = await asistenciaModel.buscar(fecha, nombre);
        res.json({ success: true, data });
    } catch (err) {
        console.error('[ROUTE asistencia] GET /', err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

router.post('/', validarRegistro, async (req, res) => {
    try {
        const id = await asistenciaModel.registrar(req.body);
        res.status(201).json({ success: true, id });
    } catch (err) {
        console.error('[ROUTE asistencia] POST /', err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
