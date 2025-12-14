const express = require('express');
const auth = require('../middleware/auth');
const getRepartidorModel = require('../utils/getRepartidorModel');

const router = express.Router();

// Crear repartidor
router.post('/', auth, async (req, res) => {
  const Repartidor = getRepartidorModel(req.body.zona);
  const repartidor = await Repartidor.create(req.body);
  res.json(repartidor);
});

// Listar por zona
router.get('/:zona', auth, async (req, res) => {
  const Repartidor = getRepartidorModel(req.params.zona);
  const repartidores = await Repartidor.find();
  res.json(repartidores);
});


router.post('/', auth, async (req, res) => {
  console.log('Zona recibida:', req.body.zona);

  const Repartidor = getRepartidorModel(req.body.zona);
  console.log('Modelo usado:', Repartidor.modelName);

  const repartidor = await Repartidor.create(req.body);
  res.json(repartidor);
});

module.exports = router;
