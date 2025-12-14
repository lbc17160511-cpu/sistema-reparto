const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const path = require('path');

require('./config/passport');

const app = express();

// 🔴 ESTA LÍNEA ES OBLIGATORIA
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/repartidores_auth');

app.use(passport.initialize());

app.use(express.static(path.join(__dirname, 'public')));

const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

const repartidorRoutes = require('./routes/repartidores');
app.use('/repartidores', repartidorRoutes);

const pedidoRoutes = require('./routes/pedidos');
app.use('/pedidos', pedidoRoutes);

const asignacionRoutes = require('./routes/asignacion');
app.use('/asignacion', asignacionRoutes);

const reporteRoutes = require('./routes/reportes');
app.use('/reportes', reporteRoutes);


app.use('/reportes', require('./routes/reportes'));


app.use('/entregas', require('./routes/entregas'));

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
