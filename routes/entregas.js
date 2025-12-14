const express = require('express');
const auth = require('../middleware/auth');
const getPedidosModel = require('../utils/getPedidoModel');

const router = express.Router();

router.put('/:id/entregar', auth, async (req, res) => {
  try {
    const Pedidos = await getPedidosModel(req.params.id);
    const pedido = await Pedidos.findById(req.params.id);

    if (!pedido) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    pedido.estado = 'entregado';
    pedido.fechaEntrega = new Date();

    await pedido.save();

    res.json({
      mensaje: 'Pedido marcado como entregado',
      pedido
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al finalizar entrega' });
  }
});

module.exports = router;
