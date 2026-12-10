// Importa la aplicación Express ya configurada desde `app.js`
const app = require("./app");

// Importa las variables de configuración (como `PORT`)
const config = require("./utils/config");

// Importa el logger para imprimir mensajes de arranque
const logger = require("./utils/logger");

// Inicia el servidor HTTP escuchando en `config.PORT`
app.listen(config.PORT, () => {
  logger.info(`Server running on port ${config.PORT}`);
});
