const RepartidoresNorte = require('../models/RepartidoresNorte');
const RepartidoresSur = require('../models/RepartidoresSur');
const RepartidoresEste = require('../models/RepartidoresEste');

module.exports = (zona) => {
  switch (zona) {
    case 'norte': return RepartidoresNorte;
    case 'sur': return RepartidoresSur;
    case 'este': return RepartidoresEste;
    default: throw new Error('Zona inválida');
  }
};
