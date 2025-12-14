const mongoose = require('mongoose');

const PedidoSchema = new mongoose.Schema({
  cliente: String,
  direccion: String,
  zona: {
    type: String,
    enum: ['norte', 'sur', 'este'],
    required: true
  },
  repartidor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Repartidor'
  },
  estado: {
    type: String,
    enum: ['pendiente', 'asignado', 'entregado'],
    default: 'pendiente'
  },
  fechaEntrega: Date
});

module.exports = PedidoSchema;
