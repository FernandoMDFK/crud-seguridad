const express = require('express');
const helmet = require('helmet');
const sequelize = require('./config/database');
const logger = require('./utils/logger');
const taskRoutes = require('./routes/tasks');

const app = express();

// --- CONTROLES DE SEGURIDAD GLOBALES ---
app.use(helmet()); // Oculta cabeceras de servidor (ej. X-Powered-By)
app.use(express.json({ limit: '10kb' })); // Previene ataques de denegación de servicio (DoS) por payloads inmensos
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Rutas
app.use('/tasks', taskRoutes);

// Manejo de rutas inexistentes
app.use((req, res) => {
    logger.warn(`Acceso a ruta no definida: ${req.originalUrl}`);
    res.status(404).json({ error: 'Endpoint no encontrado' });
});

// Manejo de errores genérico (Evita exposición de Stack Traces)
app.use((err, req, res, next) => {
    logger.error(`Error crítico del sistema: ${err.message}`);
    res.status(500).json({ error: 'Se produjo un error procesando la solicitud.' });
});

// Sincronización e inicio
sequelize.sync().then(() => {
    app.listen(3000, () => {
        logger.info('Servidor backend inicializado de forma segura en el puerto 3000');
    });
}).catch(err => {
    logger.error(`Fallo al conectar con la base de datos: ${err.message}`);
});