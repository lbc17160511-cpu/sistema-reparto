const mongoose = require('mongoose');
const PedidoSchema = require('./Pedido');

module.exports = mongoose.model('PedidosNorte', PedidoSchema, 'pedidos_norte');
