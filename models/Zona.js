const mongoose = require('mongoose');

const ZonaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    enum: ['norte', 'sur', 'este'],
    unique: true
  }
});

module.exports = mongoose.model('Zona', ZonaSchema);
