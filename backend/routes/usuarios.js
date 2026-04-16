const express        = require('express');
const router         = express.Router();
const { validarUsuario } = require('../middleware/validar');
const usuarioModel   = require('../models/usuarioModel');

router.get('/', async (req, res) => {
    try {
        const data = await usuarioModel.listarTodos();
        res.json({ success: true, data });
    } catch (err) {
        console.error('[ROUTE usuarios] GET /', err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const data = await usuarioModel.obtenerPorId(req.params.id);
        if (!data) return res.status(404).json({ success: false, error: 'Usuario no encontrado' });
        res.json({ success: true, data });
    } catch (err) {
        console.error('[ROUTE usuarios] GET /:id', err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST /api/usuarios — crear usuario (pasa por validarUsuario primero)
router.post('/', validarUsuario, async (req, res) => {
    try {
        const id = await usuarioModel.crear(req.body);
        res.status(201).json({ success: true, id });
    } catch (err) {
        if (err.number === 2627 || err.number === 2601) {
            return res.status(409).json({ success: false, error: 'El email ya existe' });
        }
        console.error('[ROUTE usuarios] POST /', err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await usuarioModel.desactivar(req.params.id);
        res.json({ success: true });
    } catch (err) {
        console.error('[ROUTE usuarios] DELETE /:id', err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
