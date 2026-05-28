const express = require('express');
const morgan = require('./middlewares/logger');
const routes = require('./routes/index');
const { notFound, errorHandler } = require('./middlewares/errorHandler');
const config = require('./config/config');

const app = express();

// Middlewares
app.use(express.json());
app.use(morgan);

// Rutas
app.use('/', routes);

// Manejo de errores
app.use(notFound);
app.use(errorHandler);

// Iniciar servidor
app.listen(config.port, () => {
  console.log(`Servidor escuchando en el puerto ${config.port}`);
});

module.exports = app;