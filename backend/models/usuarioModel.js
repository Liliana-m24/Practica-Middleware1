const { getPool, sql } = require('../db');

const usuarioModel = {

    // Obtener todos los usuarios activos
    async listarTodos() {
        const pool = await getPool();
        const result = await pool.request().query(`
            SELECT id, nombre, apellido, email, departamento
            FROM   usuarios
            WHERE  activo = 1
            ORDER  BY nombre
        `);
        return result.recordset;
    },

    // Obtener un usuario por ID
    async obtenerPorId(id) {
        const pool = await getPool();
        const result = await pool.request()
            .input('id', sql.Int, parseInt(id))
            .query('SELECT * FROM usuarios WHERE id = @id');
        return result.recordset[0] || null;
    },

    // Crear usuario nuevo
    async crear({ nombre, apellido, email, departamento }) {
        const pool = await getPool();
        const result = await pool.request()
            .input('nombre',       sql.VarChar(100), nombre)
            .input('apellido',     sql.VarChar(100), apellido     || '')
            .input('email',        sql.VarChar(150), email)
            .input('departamento', sql.VarChar(80),  departamento || '')
            .query(`
                INSERT INTO usuarios (nombre, apellido, email, departamento)
                OUTPUT INSERTED.id
                VALUES (@nombre, @apellido, @email, @departamento)
            `);
        return result.recordset[0].id;
    },

    // Borrado lógico 
    async desactivar(id) {
        const pool = await getPool();
        await pool.request()
            .input('id', sql.Int, parseInt(id))
            .query('UPDATE usuarios SET activo = 0 WHERE id = @id');
    }

};

module.exports = usuarioModel;