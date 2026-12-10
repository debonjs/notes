// Importa Mongoose para modelar documentos y conectarse a MongoDB
const mongoose = require("mongoose");

// Define la estructura y validaciones de cada documento de nota en la colección
const noteSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true, // El campo es obligatorio
    minlength: 5, // Exige al menos 5 caracteres
  },
  important: Boolean, // Indica si la nota es importante (booleano)
});

// Configura cómo se serializa un documento cuando se llama `.toJSON()` (por ejemplo, al hacer `response.json(...)`)
noteSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    // Convierte `_id` (ObjectId) a `id` (string) para estandarizar el JSON en el frontend
    returnedObject.id = returnedObject._id.toString();
    // Elimina la propiedad interna `_id` de la respuesta JSON
    delete returnedObject._id;
    // Elimina el campo de versión interno de Mongoose (`__v`)
    delete returnedObject.__v;
  },
});

// Compila y exporta el modelo "Note" asociado a la colección `notes` en MongoDB
module.exports = mongoose.model("Note", noteSchema);
