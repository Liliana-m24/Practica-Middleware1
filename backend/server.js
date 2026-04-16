require('dotenv').config();
const express  = require('express');
const cors     = require('cors');
const path     = require('path');

const { getPool } = require('./db');


const usuariosRouter   = require('./routes/usuarios');
const asistenciaRouter = require('./routes/asistencia');

const app  = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, '../frontend')));


app.use('/api/usuarios',   usuariosRouter);
app.use('/api/asistencia', asistenciaRouter);


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});


app.use((err, req, res, next) => {
    console.error('[ERROR]', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
});


(async () => {
    try {
        await getPool();  
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
            console.log(`API disponible en  http://localhost:${PORT}/api`);
        });
    } catch (err) {
        console.error('No se pudo iniciar el servidor:', err.message);
        process.exit(1);
    }
})();

module.exports = app;