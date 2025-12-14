const PedidosNorte = require('../models/PedidosNorte');
const PedidosSur = require('../models/PedidosSur');
const PedidosEste = require('../models/PedidosEste');

module.exports = (zona) => {
  switch (zona) {
    case 'norte': return PedidosNorte;
    case 'sur': return PedidosSur;
    case 'este': return PedidosEste;
    default: throw new Error('Zona inválida');
  }
};
