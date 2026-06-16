const express = require('express');
const { body, param, validationResult } = require('express-validator');
const Task = require('../models/Task');
const logger = require('../utils/logger');

const router = express.Router();

// Middleware de validación
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        logger.warn(`Petición inválida detectada en ${req.method} ${req.originalUrl}`);
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// Crear Tarea
router.post('/', [
    body('title').isString().trim().isLength({ min: 3, max: 100 }).escape(),
    body('description').optional().isString().trim().escape(),
    body('status').optional().isIn(['pending', 'in-progress', 'completed'])
], validate, async (req, res) => {
    try {
        const { title, description, status } = req.body;
        const newTask = await Task.create({ title, description, status });
        logger.info(`Recurso creado. UUID: ${newTask.id}`);
        res.status(201).json({ id: newTask.id, title: newTask.title, status: newTask.status });
    } catch (error) {
        logger.error(`Error en POST /tasks: ${error.message}`);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// Listar Tareas
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.findAll({ attributes: ['id', 'title', 'status'] });
        logger.info('Consulta general de recursos ejecutada.');
        res.json(tasks);
    } catch (error) {
        logger.error(`Error en GET /tasks: ${error.message}`);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

router.get('/:id', [
    param('id').isUUID(4).withMessage('Identificador inválido. Se requiere UUIDv4.')
], validate, async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.id);
        if (!task) {
            logger.warn(`Intento de acceso a recurso inexistente. UUID: ${req.params.id}`);
            return res.status(404).json({ error: 'Recurso no encontrado' });
        }
        logger.info(`Recurso consultado. UUID: ${req.params.id}`);
        res.json(task);
    } catch (error) {
        logger.error(`Error en GET /tasks/:id: ${error.message}`);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// Eliminar Tarea (Cumple validación estricta de UUID)
router.delete('/:id', [
    param('id').isUUID(4).withMessage('Identificador inválido. Se requiere UUIDv4.')
], validate, async (req, res) => {
    try {
        const deleted = await Task.destroy({ where: { id: req.params.id } });
        if (!deleted) {
            logger.warn(`Intento de eliminación en recurso inexistente. UUID: ${req.params.id}`);
            return res.status(404).json({ error: 'Recurso no encontrado' });
        }
        logger.info(`Recurso eliminado. UUID: ${req.params.id}`);
        res.status(204).send();
    } catch (error) {
        logger.error(`Error en DELETE /tasks: ${error.message}`);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

module.exports = router;