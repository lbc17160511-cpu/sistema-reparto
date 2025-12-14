const mongoose = require('mongoose');

const RepartidorSchema = new mongoose.Schema({
  nombre: String,
  telefono: String,
  zona: {
    type: String,
    enum: ['norte', 'sur', 'este'],
    required: true
  },
  activo: {
    type: Boolean,
    default: true
  }
});

module.exports = RepartidorSchema;
