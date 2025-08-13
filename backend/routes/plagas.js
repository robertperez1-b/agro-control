const express = require('express');
const router = express.Router();
const Plaga = require('../models/plaga.model');
const cors = require('cors');
app.use(cors());
   
// Obtener todas las plagas
router.get('/', async (req, res) => {
  try {
    const plagas = await Plaga.find().sort({ createdAt: -1 });
    res.json(plagas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Crear nueva plaga
router.post('/', async (req, res) => {
  try {
    const plaga = new Plaga(req.body);
    await plaga.save();
    res.status(201).json(plaga);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
