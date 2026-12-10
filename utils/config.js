// Carga las variables definidas en el archivo `.env` dentro de `process.env`
require("dotenv").config();

// Obtiene el puerto del servidor desde el entorno (por ejemplo, 3001 en local o el asignado en hosting)
const PORT = process.env.PORT;

// Obtiene la cadena de conexión a MongoDB desde el entorno
const MONGODB_URI = process.env.MONGODB_URI;

// Exporta las variables de configuración como un objeto reutilizable
module.exports = {
  MONGODB_URI,
  PORT,
};
