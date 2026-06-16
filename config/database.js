const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false // Desactivamos los logs nativos para no filtrar sentencias SQL completas
});

module.exports = sequelize;