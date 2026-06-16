const winston = require('winston');

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.printf(({ timestamp, level, message }) => {
            return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
        })
    ),
    transports: [
        new winston.transports.Console(),
        // Registra los eventos en un archivo sin exponer datos sensibles
        new winston.transports.File({ filename: 'security.log' })
    ]
});

module.exports = logger;