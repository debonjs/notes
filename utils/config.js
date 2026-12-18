// Carga las variables definidas en el archivo `.env` dentro de `process.env`
require("dotenv").config();

// Obtiene el puerto del servidor desde el entorno (por ejemplo, 3001 en local o el asignado en hosting)
const PORT = process.env.PORT;

// Obtiene la cadena de conexión a MongoDB desde el entorno
const MONGODB_URI = process.env.MONGODB_URI === "test"
  ? process.env.TEST_MONGODB_URI // Si es un entorno de pruebas, usa la URI de test
  : process.env.MONGODB_URI; // De lo contrario, usa la URI principal

// Exporta las variables de configuración como un objeto reutilizable
module.exports = {
  MONGODB_URI,
  PORT,
};
