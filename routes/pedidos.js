const express = require('express');
const auth = require('../middleware/auth');
const getPedidoModel = require('../utils/getPedidoModel');

const router = express.Router();

// Crear pedido
router.post('/', auth, async (req, res) => {
  const Pedido = getPedidoModel(req.body.zona);
  const pedido = await Pedido.create(req.body);
  res.json(pedido);
});

// Listar pedidos por zona
router.get('/', auth, async (req, res) => {
  if (!req.query.zona) {
    return res.json([]);
  }

  const Pedido = getPedidoModel(req.query.zona);
  const pedidos = await Pedido.find();
  res.json(pedidos);
});

module.exports = router;
