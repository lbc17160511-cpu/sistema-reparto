const express = require('express');
const auth = require('../middleware/auth');
const getPedidosModel = require('../utils/getPedidoModel');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  const { pedidoId, repartidorId } = req.body;

  try {
    // 1️⃣ Buscar el pedido (en el fragmento correcto)
    const Pedidos = await getPedidosModel(pedidoId);

    const pedido = await Pedidos.findById(pedidoId);
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    // 2️⃣ Asignar repartidor
    pedido.repartidor = repartidorId;
    pedido.estado = 'asignado';

    await pedido.save();

    res.json({
      mensaje: 'Pedido asignado correctamente',
      pedido
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al asignar pedido' });
  }
});

module.exports = router;
