// Importa configuración de entorno (PORT, MONGODB_URI)
const config = require("./utils/config");

// Crea la instancia principal de la aplicación Express
const express = require("express");
const app = express();

// Importa middlewares de terceros, router de notas, middlewares propios, logger y Mongoose
const cors = require("cors");
const notesRouter = require("./controllers/notes");
const middleware = require("./utils/middleware");
const logger = require("./utils/logger");
const mongoose = require("mongoose");

// Ajusta el comportamiento de filtros en consultas de Mongoose
mongoose.set("strictQuery", false);

// Registra el inicio del intento de conexión a MongoDB
logger.info("connecting to", config.MONGODB_URI);

// Establece la conexión con MongoDB usando la URI configurada
mongoose
  .connect(config.MONGODB_URI)
  .then(() => {
    logger.info("connected to MongoDB");
  })
  .catch((error) => {
    logger.error("error connecting to MongoDB:", error.message);
  });

// Habilita CORS para permitir peticiones desde otros orígenes cuando aplique
app.use(cors());

// Sirve archivos estáticos del build del frontend ubicados en la carpeta `dist`
app.use(express.static("dist"));

// Parsea automáticamente cuerpos de petición en formato JSON hacia `request.body`
app.use(express.json());

// Registra cada petición entrante usando el logger personalizado
app.use(middleware.requestLogger);

// Monta el router de notas bajo el prefijo `/api/notes`
app.use("/api/notes", notesRouter);

// Captura cualquier ruta que no haya coincidido con las anteriores y responde 404
app.use(middleware.unknownEndpoint);

// Captura y formatea errores pasados mediante `next(error)` (debe ir al final)
app.use(middleware.errorHandler);

// Exporta `app` para que `index.js` (o un runner de pruebas) la utilice
module.exports = app;
