const mongoose = require('mongoose');
const PedidoSchema = require('./Pedido');

module.exports = mongoose.model('PedidosSur', PedidoSchema, 'pedidos_sur');
