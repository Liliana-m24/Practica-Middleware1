const { getPool, sql } = require('../db');

function hoy() {
    return new Date().toISOString().split('T')[0];
}

const asistenciaModel = {

    // Buscar asistencias por fecha y nombre opcional
    async buscar(fecha, nombre) {
        const pool  = await getPool();
        const filtro = nombre ? `%${nombre}%` : '%';

        const result = await pool.request()
            .input('fecha',  sql.Date,        fecha)
            .input('nombre', sql.VarChar(200), filtro)
            .query(`
                SELECT
                    u.id,
                    u.nombre + ' ' + u.apellido  AS nombre,
                    a.retardo,
                    a.hora_entrada,
                    a.fecha
                FROM   asistencia  a
                JOIN   usuarios    u ON u.id = a.usuario_id
                WHERE  a.fecha = @fecha
                  AND  (u.nombre LIKE @nombre OR u.apellido LIKE @nombre)
                  AND  u.activo = 1
                ORDER  BY u.nombre
            `);

        // Formatear retardo como Sí/No para la vista
        return result.recordset.map(r => ({
            ...r,
            retardo_label: r.retardo ? 'Sí' : 'No'
        }));
    },

    // Estadísticas del día
    async stats(fecha) {
        const pool = await getPool();
        const result = await pool.request()
            .input('fecha', sql.Date, fecha || hoy())
            .query(`
                SELECT
                    COUNT(*)                         AS total,
                    SUM(CAST(retardo AS INT))         AS con_retardo,
                    COUNT(*) - SUM(CAST(retardo AS INT)) AS puntuales
                FROM  asistencia
                WHERE fecha = @fecha
            `);
        return result.recordset[0];
    },

    // Registrar o actualizar asistencia 
    async registrar({ usuario_id, fecha, hora_entrada, retardo, observacion }) {
        const pool = await getPool();
        const result = await pool.request()
            .input('usuario_id',  sql.Int,         parseInt(usuario_id))
            .input('fecha',       sql.Date,         fecha)
            .input('hora',        sql.VarChar(10),  hora_entrada || null)
            .input('retardo',     sql.Bit,          retardo ? 1 : 0)
            .input('observacion', sql.VarChar(255), observacion || null)
            .query(`
                MERGE asistencia AS target
                USING (SELECT @usuario_id AS uid, @fecha AS fch) AS source
                    ON target.usuario_id = source.uid AND target.fecha = source.fch
                WHEN MATCHED THEN
                    UPDATE SET hora_entrada = @hora,
                               retardo      = @retardo,
                               observacion  = @observacion
                WHEN NOT MATCHED THEN
                    INSERT (usuario_id, fecha, hora_entrada, retardo, observacion)
                    VALUES (@usuario_id, @fecha, @hora, @retardo, @observacion)
                OUTPUT INSERTED.id;
            `);
        return result.recordset[0]?.id;
    }

};

module.exports = asistenciaModel;