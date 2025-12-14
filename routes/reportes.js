const express = require('express');
const auth = require('../middleware/auth');

const PedidosNorte = require('../models/PedidosNorte');
const PedidosSur = require('../models/PedidosSur');
const PedidosEste = require('../models/PedidosEste');

const router = express.Router();

router.get('/entregas', auth, async (req, res) => {
  const { zona, repartidor, desde, hasta } = req.query;

  // Construcción del filtro dinámico
  const filtro = { estado: 'entregado' };

  if (repartidor) {
    filtro.repartidor = repartidor;
  }

  if (desde || hasta) {
    filtro.fechaEntrega = {};
    if (desde) filtro.fechaEntrega.$gte = new Date(desde);
    if (hasta) filtro.fechaEntrega.$lte = new Date(hasta);
  }

  let resultados = [];

  // Selección de fragmentos
  if (zona === 'norte') {
    resultados = await PedidosNorte.find(filtro);
  } else if (zona === 'sur') {
    resultados = await PedidosSur.find(filtro);
  } else if (zona === 'este') {
    resultados = await PedidosEste.find(filtro);
  } else {
    // Sin zona → consultar todos los fragmentos
    const [norte, sur, este] = await Promise.all([
      PedidosNorte.find(filtro),
      PedidosSur.find(filtro),
      PedidosEste.find(filtro)
    ]);

    resultados = [...norte, ...sur, ...este];
  }

  res.json(resultados);
});

module.exports = router;
