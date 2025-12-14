const express = require('express');
const passport = require('passport');
const jwt = require('jsonwebtoken');

const router = express.Router();

router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get(
  '/google/callback',
  passport.authenticate('google', { session: false }),
  (req, res) => {

    const token = jwt.sign(
      { id: req.user._id, rol: req.user.rol },
      'CLAVE_SECRETA',
      { expiresIn: '1h' }
    );

    // 🔴 REDIRECCIÓN AL DASHBOARD
    res.redirect(`/dashboard.html?token=${token}`);
  }
);

module.exports = router;
