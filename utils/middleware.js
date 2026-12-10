// Importa el logger centralizado para imprimir detalles de peticiones y errores
const logger = require("./logger");

// Middleware que se ejecuta en cada petición entrante para registrar método, ruta y cuerpo
const requestLogger = (request, response, next) => {
  logger.info("Method:", request.method);
  logger.info("Path:  ", request.path);
  logger.info("Body:  ", request.body);
  logger.info("---");
  // Pasa el control al siguiente middleware o ruta de la cadena
  next();
};

// Middleware final de rutas: se ejecuta solo si ninguna ruta anterior respondió
const unknownEndpoint = (request, response) => {
  // Responde con HTTP 404 y un objeto JSON indicando que la ruta no existe
  response.status(404).send({ error: "unknown endpoint" });
};

// Middleware de manejo de errores (Express lo reconoce por tener 4 parámetros: error, req, res, next)
const errorHandler = (error, request, response, next) => {
  // Registra el mensaje del error en consola/logger
  logger.error(error.message);

  // Si el ID enviado en la URL no tiene formato válido de ObjectId en MongoDB/Mongoose
  if (error.name === "CastError") {
    return response.status(400).send({ error: "malformatted id" });
  } else if (error.name === "ValidationError") {
    // Si falla alguna validación del esquema de Mongoose (por ejemplo, `required` o `minlength`)
    return response.status(400).json({ error: error.message });
  }

  // Si el error no corresponde a los casos anteriores, lo delega al manejador por defecto de Express
  next(error);
};

// Exporta los tres middlewares como propiedades de un objeto
module.exports = {
  requestLogger,
  unknownEndpoint,
  errorHandler,
};
