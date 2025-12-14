const mongoose = require('mongoose');
const RepartidorSchema = require('./Repartidor');

module.exports = mongoose.model('RepartidoresNorte', RepartidorSchema, 'repartidores_norte');
