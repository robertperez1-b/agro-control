require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const plagaRoutes = require('./routes/plagas');

const app = express();

// Conexión MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB conectado'))
  .catch(err => console.error('❌ Error MongoDB:', err));

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/plagas', plagaRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Servidor en http://localhost:${PORT}`));
