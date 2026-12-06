require("dotenv").config();
const morgan = require("morgan");
const express = require("express");
const cors = require("cors");
const Note = require("./models/note");

const app = express();

// middlewares iniciales
app.use(cors()); // cors
app.use(express.json()); // parseo
app.use(morgan("tiny")); // logs
app.use(express.static("dist")); // archivos estaticos

// Rutas de la aplicación
// ================= GET HOME =================
app.get("/", (request, response) => {
  response.send("<h1>Hello World! </h1>");
});

// ================= GET =================
app.get("/api/notes", (request, response, next) => {
  Note.find({})
    .then((notes) => {
      response.json(notes);
    })
    .catch((error) => next(error));
});

// ================= GET BY ID =================
app.get("/api/notes/:id", (request, response, next) => {
  Note.findById(request.params.id)
    .then((note) => {
      if (note) {
        response.json(note);
      } else {
        response.status(404).end();
      }
    })
    .catch((error) => next(error));
});

// ================= DELETE by id =================
app.delete("/api/notes/:id", (request, response, next) => {
  Note.findByIdAndDelete(request.params.id)
    .then(() => {
      response.status(204).end();
    })
    .catch((error) => next(error));
});

// ================= POST =================
app.post("/api/notes", (request, response, next) => {
  const { content, important } = request.body;

  if (!content) {
    return response.status(400).json({
      error: "Content missing",
    });
  }

  const note = new Note({
    content,
    important: important || false,
  });

  note
    .save()
    .then((savedNote) => {
      // `savedNote` también pasa por `toJSON` al enviarse como JSON
      response.json(savedNote);
    })
    .catch((error) => next(error));
});

// =================  PUT =================
app.put("/api/notes/:id", (request, response, next) => {
  const { content, important } = request.body;

  Note.findByIdAndUpdate(
    request.params.id,
    { content, important },
    {
      returnDocument: "after",
      runValidators: true,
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

// Middleware para rutas no encontradas (debe ir despues de las rutas)
const unknownEndpoint = (request, response) => {
  response.status(404).send({
    error: "unknown endpoint",
  });
};

app.use(unknownEndpoint);

// ========================= handle error middleware =========================
const errorHandler = (error, request, response, next) => {
  console.error(error.message);

  if (error.name === "CastError") {
    return response.status(400).send({ error: "malformatted id" });
  } else if (error.name === "ValidationError") {
    return response.status(400).json({ error: error.message });
  }
  next(error);
};

app.use(errorHandler);

const PORT = process.env.PORT;
app.listen(PORT);
console.log(`Server running on port ${PORT}`);
