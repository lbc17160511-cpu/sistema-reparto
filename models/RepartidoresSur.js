const mongoose = require('mongoose');
const RepartidorSchema = require('./Repartidor');

module.exports = mongoose.model('RepartidoresSur', RepartidorSchema, 'repartidores_sur');
