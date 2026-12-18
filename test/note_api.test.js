// Importa `test` para definir casos de prueba y `after` para ejecutar limpieza al final
const { test, after } = require("node:test");
const assert = require("node:assert");
// Importa Mongoose para gestionar y cerrar la conexión con MongoDB
const mongoose = require("mongoose");
// Importa Supertest para hacer peticiones HTTP de prueba contra la app de Express
const supertest = require("supertest");
// Importa la instancia de la aplicación Express (separada del servidor/puerto de escucha)
const app = require("../app");

// Envuelve `app` en un agente de Supertest para enviar peticiones HTTP (GET, POST, etc.)
const api = supertest(app);



// Define una prueba asíncrona (`async`) que verifica la respuesta del endpoint
test("notes are returned as json", async () => {
  await api
    .get("/api/notes") // Envía una petición HTTP GET a la ruta /api/notes
    .expect(200) // Verifica que el código de estado HTTP sea 200 (OK)
    .expect("Content-Type", /application\/json/); // Verifica que la cabecera Content-Type coincida con JSON
});

// Define otra prueba que verifica que el cuerpo de la respuesta sea un arreglo
test("response body is an array", async () => {
  const response = await api.get("/api/notes");
  assert.strictEqual(Array.isArray(response.body), true)
});

// Hook que se ejecuta una sola vez después de que terminen todas las pruebas de este archivo
after(async () => {
  // Cierra la conexión de Mongoose para que el proceso de Node no quede colgado
  await mongoose.connection.close();
});
