// Función para registros generales o informativos; acepta cualquier cantidad de argumentos (`...params`)
const info = (...params) => {
  console.log(...params);
};

// Función para registros de error; envía la salida al flujo de error estándar (`stderr`)
const error = (...params) => {
  console.error(...params);
};

// Exporta ambas funciones para usarlas en lugar de `console.log` / `console.error` directos
module.exports = {
  info,
  error,
};
