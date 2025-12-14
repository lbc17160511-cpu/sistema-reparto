const mongoose = require('mongoose');
const PedidoSchema = require('./Pedido');

module.exports = mongoose.model('PedidosEste', PedidoSchema, 'pedidos_este');
