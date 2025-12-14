const mongoose = require('mongoose');
const RepartidorSchema = require('./Repartidor');

module.exports = mongoose.model('RepartidoresEste', RepartidorSchema, 'repartidores_este');
