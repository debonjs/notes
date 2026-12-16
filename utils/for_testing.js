// Recibe un texto (`string`) y devuelve ese mismo texto al revés
const reverse = (string) => {
  return string
    .split("") // 1. Convierte el texto en un arreglo de caracteres: "hola" -> ["h", "o", "l", "a"]
    .reverse() // 2. Invierte el orden del arreglo: ["a", "l", "o", "h"]
    .join(""); // 3. Vuelve a unir los elementos en un solo texto: "aloh"
};

// Recibe un arreglo de números (`array`) y devuelve su promedio
const average = (array) => {
  // Función acumuladora que suma cada elemento (`item`) al total acumulado (`sum`)
  const reducer = (sum, item) => {
    return sum + item;
  };

  // 1. `.reduce(reducer, 0)` suma todos los elementos empezando en 0
  // 2. Divide la suma total entre la cantidad de elementos (`array.length`)
  return array.length === 0
    ? 0
    : array.reduce(reducer, 0) / array.length;
};

module.exports = {
  reverse,
  average,
};
