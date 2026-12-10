// Crea una instancia de Router aislada para agrupar las rutas de notas
const notesRouter = require("express").Router();

// Importa el modelo `Note` para consultar y modificar documentos en MongoDB
const Note = require("../models/note");

// GET /api/notes -> obtiene todas las notas almacenadas
notesRouter.get("/", (request, response, next) => {
  Note.find({})
    .then((notes) => {
      // Envía el arreglo de notas como JSON (cada una pasa por `toJSON`)
      response.json(notes);
    })
    .catch((error) => next(error));
});

// GET /api/notes/:id -> busca una nota específica por su ID
notesRouter.get("/:id", (request, response, next) => {
  Note.findById(request.params.id)
    .then((note) => {
      if (note) {
        // Si existe, devuelve la nota con estado 200
        response.json(note);
      } else {
        // Si no existe ningún documento con ese ID válido, devuelve 404 sin cuerpo
        response.status(404).end();
      }
    })
    // Si el ID tiene formato inválido (CastError) u ocurre otro fallo, pasa al `errorHandler`
    .catch((error) => next(error));
});

// POST /api/notes -> crea y guarda una nueva nota en la base de datos
notesRouter.post("/", (request, response, next) => {
  const body = request.body;

  // Construye una nueva instancia del modelo con los datos recibidos
  const note = new Note({
    content: body.content,
    important: body.important || false, // Por defecto es `false` si no se envía
  });

  // Guarda la nota en MongoDB (aquí se ejecutan las validaciones del esquema)
  note
    .save()
    .then((savedNote) => {
      // Devuelve la nota ya guardada en JSON
      response.json(savedNote);
    })
    .catch((error) => next(error));
});

// DELETE /api/notes/:id -> elimina una nota por su ID
notesRouter.delete("/:id", (request, response, next) => {
  Note.findByIdAndDelete(request.params.id)
    .then(() => {
      // Responde con 204 (No Content) indicando que la operación se completó
      response.status(204).end();
    })
    .catch((error) => next(error));
});

// PUT /api/notes/:id -> actualiza una nota existente
notesRouter.put("/:id", (request, response, next) => {
  const { content, important } = request.body;

  Note.findByIdAndUpdate(
    request.params.id,
    { content, important },
    {
      returnDocument: "after", // Devuelve el documento ya actualizado
      runValidators: true, // Aplica las validaciones del esquema también en actualizaciones
    },
  )
    .then((updatedNote) => {
      if (updatedNote) {
        response.json(updatedNote);
      } else {
        response.status(404).end();
      }
    })
    .catch((error) => next(error));
});

// Exporta el router para montarlo en `app.js`
module.exports = notesRouter;
