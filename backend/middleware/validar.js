function validarBusqueda(req, res, next) {
    const { fecha, nombre } = req.query;

    // La fecha es obligatoria
    if (!fecha) {
        return res.status(400).json({
            success: false,
            error: 'El parámetro "fecha" es obligatorio'
        });
    }

    // Validar formato YYYY-MM-DD
    const regexFecha = /^\d{4}-\d{2}-\d{2}$/;
    if (!regexFecha.test(fecha)) {
        return res.status(400).json({
            success: false,
            error: 'Formato de fecha inválido. Use YYYY-MM-DD'
        });
    }

    // Sanitizar nombre si viene: elimina caracteres peligrosos
    if (nombre) {
        req.query.nombre = nombre.trim().replace(/[<>"'%;()&+]/g, '');
    }

    // Log de auditoría
    console.log(`[MIDDLEWARE] Búsqueda — fecha: ${fecha} nombre: "${nombre || '*'}" — ${new Date().toISOString()}`);

    next();
}

// --- Middleware para registro de asistencia ---
function validarRegistro(req, res, next) {
    const { usuario_id, fecha } = req.body;

    if (!usuario_id || !fecha) {
        return res.status(400).json({
            success: false,
            error: 'Los campos usuario_id y fecha son obligatorios'
        });
    }

    if (isNaN(parseInt(usuario_id))) {
        return res.status(400).json({
            success: false,
            error: 'usuario_id debe ser un número entero'
        });
    }

    const regexFecha = /^\d{4}-\d{2}-\d{2}$/;
    if (!regexFecha.test(fecha)) {
        return res.status(400).json({
            success: false,
            error: 'Formato de fecha inválido. Use YYYY-MM-DD'
        });
    }

    console.log(`[MIDDLEWARE] Registro asistencia — usuario_id: ${usuario_id} fecha: ${fecha} — ${new Date().toISOString()}`);

    next();
}

// --- Middleware para creación de usuario ---
function validarUsuario(req, res, next) {
    const { nombre, email } = req.body;

    if (!nombre || !email) {
        return res.status(400).json({
            success: false,
            error: 'Los campos nombre y email son obligatorios'
        });
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        return res.status(400).json({
            success: false,
            error: 'El email no tiene un formato válido'
        });
    }

    console.log(`[MIDDLEWARE] Crear usuario — nombre: "${nombre}" — ${new Date().toISOString()}`);

    next();
}

module.exports = { validarBusqueda, validarRegistro, validarUsuario };
