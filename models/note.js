const mongoose = require("mongoose");

mongoose.set("strictQuery", false);

const url = process.env.MONGODB_URI;
console.log("Connecting to MongoDB");

mongoose
  .connect(url)
  .then(() => {
    console.log("Conected to MongoDb");
  })
  .catch((error) => {
    console.error("Error: ", error.message);
  });

const noteSchema = new mongoose.Schema({
  content: {
    type: String,
    minLength: 5,
    required: true,
  },
  important: Boolean,
});

// Formatea los documentos al serializarse a JSON:
// agrega `id` en string y elimina `_id` y `__v`
noteSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

module.exports = mongoose.model("Note", noteSchema);
